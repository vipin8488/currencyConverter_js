const BASE_URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";   //this is the base url of the api


const dropdowns = document.querySelectorAll(".dropdown select");  //this will select all the dropdowns
const btn = document.querySelector(" form button ");                 //this will select the button
const fromCurr = document.querySelector(".from select");    //this will select the first dropdown
const toCurr = document.querySelector(".to select");        //this will select the second dropdown
const msg = document.querySelector(".msg");                     //this will select the msg div

for (let select of dropdowns){                //select is at html and its use to create option tag in select tag
  for (Currcode in countryList){               //Currcode will have the key value of countryList object on each iteration
    let newOption = document.createElement("option");
    newOption.innerText = Currcode;
    newOption.value = Currcode;
    
    if (select.name === "from" && Currcode === "USD") {
      newOption.selected = true;
    }
    else if (select.name === "to" && Currcode === "INR") {
      newOption.selected = true;
    }

    select.append(newOption);
  }
  select.addEventListener("change", (evt) =>{
    updateFlag(evt.target);   //e.target will give the select tag and we will pass it to updateFlag function
  });
}

//function that help to change the flag according to the selected currency
const updateFlag = (element) =>{
  let Currcode = element.value;
  let countryCode = countryList[Currcode];  //getting the country code of the selected currency from countryList object
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;  //creating the new src for the img tag
  let img = element.parentElement.querySelector("img"); //getting the img tag of the selected currency
  img.src = newSrc;  //changing the src of the img tag
}

//addiing event listener to the button
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");  // .amount input is used to select the input tag inside the div with class amount
  let amtvalue = amount.value;
  if (amtvalue === "" || amtvalue < 1){
    amtvalue = 1;
    amount.value = "1";
  }

  const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`; //creating the url for the api call, here we use .value to get the selected value of the dropdown and use toLowerCase() to convert it to lowercase because the api only accept lowercase currency code
  let response = await fetch(URL)  //fetching the data from the api
  let data = await response.json();  //converting the response to json
  let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()]; //getting the exchange rate from the data

  let finalAmount = (amtvalue * rate).toFixed(2); //calculating the final amount and fixing it to 2 decimal places
  msg.innerText = `${amtvalue} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`; //displaying the result in the msg div
};


btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

window.addEventListener("load", () => {
  updateExchangeRate();
});
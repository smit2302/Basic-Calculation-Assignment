function getValues(){
    let num1 = parseFloat(document.getElementById("num1").value);
    let num2 = parseFloat(document.getElementById("num2").value);
    return [num1, num2];
}

function add(){
    let [a,b] = getValues();
    document.getElementById("result").innerText = a + b;
}

function subtract(){
    let [a,b] = getValues();
    document.getElementById("result").innerText = a - b;
}

function multiply(){
    let [a,b] = getValues();
    document.getElementById("result").innerText = a * b;
}

function divide(){
    let [a,b] = getValues();
    if(b === 0){
        document.getElementById("result").innerText = "Cannot divide by 0";
    }else{
        document.getElementById("result").innerText = a / b;
    }
}
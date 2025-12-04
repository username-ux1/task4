function tap(){
var n1 = parseInt(document.getElementById("n1").value);
let result = 0;
let sign = 1;
if(isNaN(n1)){
 document.getElementById("result").innerText = "Please enter a valid number.";
        document.getElementById("result").style.color = "red";
        return;
    }
     
     if(n1<0){
        sign = -1;
        n1=sign*n1;
     }
    {while(n1!=0){
     let x= n1 % 10;
result=result*10 + x;               
 n1 = Math.floor(n1 / 10); 

}
}
result = result * sign;




document.getElementById("result").style.color = "black";
document.getElementById("result").innerText = "Reversed number : " + result;
}
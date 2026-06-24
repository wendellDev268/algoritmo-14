let nome=0, idade=0, ingresso=100;
nome=(prompt("digite seu nome"))
idade=parseInt(prompt("digite sua idade"))
confirm("vamos calcular o desconto do ingresso")

if(idade<0 || idade>111){
    document.getElementById("total").innerText="idade invalida"
}
else if(idade<5){
    document.getElementById("total").innerText="nome: "+nome+" categoria: bebe "+"valor final: 100% de desconto"
}
else if(idade<13){
    document.getElementById("total").innerText="nome: "+nome+" categoria: infantil "+"valor final: 50% de desconto"
}
else if(idade<18){
    document.getElementById("total").innerText="nome: "+nome+" Categoria: Juvenil "+"valor final : 20% de desconto"
}
else if(idade<60){
    document.getElementById("total").innerText="nome: "+nome+" Categoria: adulto "+"valor final : paga valor integral (sem desconto)"
}
else if(idade<111){
    document.getElementById("total").innerText="nome: "+nome+" Categoria: senior "+"valor final : 30% de desconto (Estatudo do Idoso)"
}
else{
    document.getElementById("total").innerText="idade invalida"
}
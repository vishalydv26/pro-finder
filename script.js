
window.onload = async ()=>{
    
 input.addEventListener('keydown', (event) => {
        if (event.key === "Enter") {
             event.preventDefault();
            formsubmit();
        }  
 });
const logo = document.querySelector(".logo");
const body = document.body;

logo.addEventListener("click", () => {
    logo.classList.add("rot")
    if (body.classList.contains("darkmode")) {
        body.classList.remove("darkmode");
        body.classList.add("lightmode");
          
    } else {
        body.classList.remove("lightmode");
        body.classList.add("darkmode");
         logo.classList.remove("rot")
    }
      
});
await getuser('Jashan-Maan')
await getuser('hardeepsingh34')

}
const formsubmit=() =>{
    const input=document.getElementById("input");
    if(input.value!=""){
        getuser(input.value);
       console.log(input.value);
        input.value="";
    }
}


const getuser=async (username)=>{
 const api="https://api.github.com/users"
 const main =document.getElementById("main");
 const response= await fetch(`${api}/${username}`);
 const data = await response.json();
 if(data.message === "Not Found"){

 const card1=`
 <div class="card">
    <div class="div1">
     <img class="image" src="/Images/pexels-einfoto-14137300.jpg"> 
 
    </div> 
    <div class="div2"> 
    <h2>Invalid UserName</h2>

    </div> 
      
    </div> 
 
 `
 main.innerHTML=card1;
 }
 else{
     const card=`
 <div class="card">
    <div class="div1">
      <img class="image" src=${data.avatar_url}> 
    </div> 
    <div class="div2"> 
    <h2>${data.name?data.name:"Mr.India"}</h2>

    <p>${data.bio?data.bio:""}</p>
    <ul>
    <li>${data.following}<strong> - following </strong></li>
    <li>${data.followers}<strong> - followers </strong></li>
    <li>${data.public_repos}<strong> - Repos </strong></li>
    </ul>
    </div> 
      
    </div> 
 <button class="btn1"><a class="anchor" href="https://github.com/${username}"
>View on GITHUB</a></button>
 `
 main.innerHTML=card;
 }
 
}
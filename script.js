const PASSWORD = "yota12"; 

function login(){
  const input = document.getElementById("password").value;
  const error = document.getElementById("error");

  if(input === PASSWORD){
    document.getElementById("loginBox").style.display="none";
    document.getElementById("panel").style.display="block";
    loadInfo();
    log("Admin Access Granted");
  }else{
    error.style.display="block";
  }
}

function loadInfo(){
  document.getElementById("os").textContent = navigator.platform;
  document.getElementById("br").textContent = navigator.userAgent.split(")")[0]+")";
  document.getElementById("lg").textContent = navigator.language;
  document.getElementById("sc").textContent = screen.width+" x "+screen.height;
  document.getElementById("tz").textContent =
    Intl.DateTimeFormat().resolvedOptions().timeZone;
}

function log(text){
  const time = new Date().toLocaleTimeString();
  document.getElementById("logBox").innerHTML +=
    `&gt; [${time}] ${text}<br>`;
}

document.addEventListener("keydown", e=>{
  if(e.key === "Escape"){
    document.getElementById("panel").style.display="none";
    document.getElementById("loginBox").style.display="block";
  }
});

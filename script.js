// Auto transition from Page 1 (loading) to Page 2 after 60 seconds (1 minute)
window.onload = function(){
  setTimeout(() => {
    document.getElementById("page1").style.display="none";
    document.getElementById("page2").style.display="block";
  }, 10000); // 10000 milliseconds = 10 seconds
};

function goToPage3(){
  document.getElementById("page2").style.display="none";
  document.getElementById("page3").style.display="block";
}

// Make "No" button run away
document.addEventListener("DOMContentLoaded", () => {
  const noBtn = document.getElementById("noBtn");
  noBtn.addEventListener("mouseover", function(){
    this.style.position = "absolute";
    this.style.left = Math.random()*300 + "px";
    this.style.top = Math.random()*200 + "px";
  });
});

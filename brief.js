"use strict";
const steps = [
  {tag:"Open ride",copy:"Nana’s earlier yes covered 5:30. The 4:30 pickup still needs a driver.",origin:"Family plan",button:"Ask Diego",css:""},
  {tag:"Awaiting a reply",copy:"“Diego, can you pick up Ava at dance at 4:30?” The ride stays open while he decides.",origin:"Diego’s text messages",button:"See his reply",css:"pending"},
  {tag:"4:30 ride confirmed",copy:"Diego accepts 4:30. Maya’s assistant can now tell her who has Ava. The pickup itself is still ahead.",origin:"Maya’s original conversation",button:"Replay",css:"done"}
];
let step=0;
const prev=document.querySelector("#stage-back");
const next=document.querySelector("#stage-next");
function renderStep(){
  const item=steps[step], tag=document.querySelector("#stage-status");
  tag.textContent=item.tag; tag.className="status-tag "+item.css;
  document.querySelector("#stage-copy").textContent=item.copy;
  document.querySelector("#stage-origin").textContent=item.origin;
  next.textContent=item.button; prev.disabled=step===0;
  document.querySelectorAll(".stepmeter i").forEach((el,index)=>el.classList.toggle("active",index===step));
}
next.addEventListener("click",()=>{step=(step+1)%steps.length;renderStep()});
prev.addEventListener("click",()=>{step=Math.max(0,step-1);renderStep()});
const partners={
  ohai:["Keep the conversation in Ohai.","Ohai already helps a Circle coordinate rides. With permission, Kori could ask a helper who uses another service whether the new time works, then return the accepted time to the original Circle.","Paid Circles still using Ohai for family requests at day 60, compared with its existing handoff."],
  haven:["Give Haven a household answer.","Haven can keep a client’s personal memory and the original request. Kori could return only the proposed window and its status, so a meeting change accounts for the family without exposing another adult’s diary.","Family requests completed in Haven and subsequent corrections per request."],
  instinct:["Bring an outside helper into the plan.","Instinct already coordinates group chats and carpools. A Kori pilot could let its group agent request a specific, expiring reply from a helper who prefers another assistant.","Confirmed mixed-provider plans and repeat group use after eight weeks."],
  display:["Make the kitchen screen trustworthy.","A Skylight or Cozyla household could keep its familiar display. A proposed connection would send a permitted plan update after someone accepts the new time, with private work details left out.","Corrections to displayed commitments, weekly household use, and subsequent renewal."]
};
const sources={
  ohai:["https://www.ohai.ai/features/ai-household-collaboration-tools/","Ohai’s collaboration features"],
  haven:["https://www.mayfield.com/the-ultimate-project-is-your-digital-self-issue-46/","Mayfield on Haven’s personal assistant"],
  instinct:["https://techcrunch.com/2026/10/05/instinct-brings-its-ai-agent-to-group-chats-even-for-friends-without-an-account/","Instinct’s group-chat launch"],
  display:["https://assistant.myskylight.com/","Skylight’s family assistant"]
};
document.querySelectorAll("[data-partner]").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll("[data-partner]").forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
    const [title,body,metric]=partners[button.dataset.partner];
    const src=document.querySelector("#partner-source");[src.href,src.textContent]=sources[button.dataset.partner];
    document.querySelector("#partner-title").textContent=title;
    document.querySelector("#partner-body").textContent=body;
    document.querySelector("#partner-metric").textContent=metric;
  })
});
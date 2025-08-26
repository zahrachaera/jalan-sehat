let participants=[];

function addParticipant(){
  const name=document.getElementById("participantName").value.trim();
  if(!name){alert("Masukkan nama peserta!");return;}
  participants.push(name);
  document.getElementById("participantName").value="";
  renderParticipants();
}

function renderParticipants(){
  const list=document.getElementById("participantsList");
  list.innerHTML="";
  participants.forEach((p,i)=>{
    const div=document.createElement("div");
    div.className="participant";
    div.innerHTML=`<span>${p}</span>
      <button style="background:#ef4444;width:auto;padding:4px 8px" onclick="removeParticipant(${i})">Hapus</button>`;
    list.appendChild(div);
  });
}

function removeParticipant(i){
  participants.splice(i,1);
  renderParticipants();
}

function startEvent(){
  const name=document.getElementById("eventName").value;
  const date=document.getElementById("eventDate").value;
  const place=document.getElementById("startPlace").value;
  if(!name||!date||!place){alert("Lengkapi data acara!");return;}
  document.getElementById("certBox").style.display="block";
  document.getElementById("certInfo").innerText=`${name} | ${place} | ${new Date(date).toLocaleString()}`;
}

function resetApp(){
  document.getElementById("eventName").value="";
  document.getElementById("eventDate").value="";
  document.getElementById("startPlace").value="";
  participants=[];
  renderParticipants();
  document.getElementById("certBox").style.display="none";
}

function printCert(){
  const cert=document.getElementById("certBox").innerHTML;
  const win=window.open("","Cetak","width=600,height=400");
  win.document.write(`<html><head><title>Sertifikat</title></head><body>${cert}</body></html>`);
  win.document.close();
  win.print();
}
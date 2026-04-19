function runField(){
  const state = document.getElementById('state').value;
  let output = document.getElementById('output');

  if(state === "Flooded"){
    output.innerHTML = `
      <p>🚨 Do NOT engage</p>
      <p><strong>Script:</strong> I'm pretty wiped — can we talk tomorrow?</p>
    `;
  } else if(state === "Elevated"){
    output.innerHTML = `
      <p>⚠️ Keep it brief</p>
      <p><strong>Script:</strong> I've got 10 minutes — what's up?</p>
    `;
  } else {
    output.innerHTML = `
      <p>✅ Proceed</p>
    `;
  }
}

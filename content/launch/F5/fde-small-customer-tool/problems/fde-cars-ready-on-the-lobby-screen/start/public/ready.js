const state = document.querySelector("#state");
const list = document.querySelector("#list");
const again = document.querySelector("#again");

async function ask() {
  const answer = await fetch("/api/ready");
  const { cars } = await answer.json();
  for (const { car, owner, bay } of cars) {
    const row = list.tBodies[0].insertRow();
    for (const text of [car, owner, bay]) row.insertCell().textContent = text;
  }
  list.hidden = false;
}

ask();

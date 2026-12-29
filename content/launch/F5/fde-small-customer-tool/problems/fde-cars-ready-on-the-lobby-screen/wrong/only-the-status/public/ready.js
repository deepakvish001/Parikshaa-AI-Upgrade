const state = document.querySelector("#state");
const list = document.querySelector("#list");
const again = document.querySelector("#again");

// The page is always in exactly one state, and every part of it is set each time.
function show(words, { cars = [], asking = false } = {}) {
  state.textContent = words;
  list.tBodies[0].replaceChildren();
  for (const { car, owner, bay } of cars) {
    const row = list.tBodies[0].insertRow();
    for (const text of [car, owner, bay]) row.insertCell().textContent = text;
  }
  list.hidden = cars.length === 0;
  again.hidden = asking;
}

async function ask() {
  show("Asking the workshops…", { asking: true });
  let answer;
  try {
    answer = await fetch("/api/ready");
    if (!answer.ok) throw new Error(`The server answered ${answer.status}`);
  } catch (error) {
    console.warn(error);
    return show("We could not ask the workshops. A car may be ready all the same: please call them.");
  }
  const { cars } = await answer.json();
  if (cars.length === 0) show("No car is ready yet.");
  else show(cars.length === 1 ? "1 car is ready." : `${cars.length} cars are ready.`, { cars });
}

again.addEventListener("click", ask);
ask();

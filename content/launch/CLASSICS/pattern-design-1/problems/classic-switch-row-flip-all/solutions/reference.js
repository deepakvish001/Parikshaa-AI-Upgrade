const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let lights;
let flipped = 0;
let total = 0;

// A row of n lights, all off.
function setupRow(n) {
  lights = new Uint8Array(n);
  flipped = 0;
  total = 0;
}

// Switch light i (from 1) on.
function turnOn(i) {
  if (lights[i - 1] === flipped) {
    lights[i - 1] = 1 - flipped;
    total++;
  }
}

// Switch light i (from 1) off.
function turnOff(i) {
  if (lights[i - 1] !== flipped) {
    lights[i - 1] = flipped;
    total--;
  }
}

// Every light changes its state.
function flip() {
  flipped = 1 - flipped;
  total = lights.length - total;
}

// 1 if every light is on, else 0.
function allOn() {
  return total === lights.length ? 1 : 0;
}

// 1 if some light is on, else 0.
function anyOn() {
  return total > 0 ? 1 : 0;
}

// The number of lights that are on.
function howMany() {
  return total;
}

setupRow(Number(data[0]));
const out = [];
const ask = { all: allOn, any: anyOn, count: howMany };
let at = 2;
for (let line = 0; line < Number(data[1]); line++) {
  const op = data[at++];
  if (op === "on") turnOn(Number(data[at++]));
  else if (op === "off") turnOff(Number(data[at++]));
  else if (op === "flip") flip();
  else out.push(ask[op]());
}
console.log(out.join("\n"));

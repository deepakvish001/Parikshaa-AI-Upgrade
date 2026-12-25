const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let values = [];
let stock = [];

// The note values, from the smallest to the largest. The machine starts empty.
function setNotes(noteValues) {
  values = noteValues.slice();
  stock = noteValues.map(() => 0);
}

// Add counts[i] notes of the i-th value.
function deposit(counts) {
  for (let i = 0; i < counts.length; i++) stock[i] += counts[i];
}

// Return the notes given of each value, or null if the machine refuses.
function withdraw(amount) {
  const paid = values.map(() => 0);
  let rest = amount;
  for (let i = values.length - 1; i >= 0; i--) {
    paid[i] = Math.min(stock[i], Math.floor(rest / values[i]));
    rest -= paid[i] * values[i];
  }
  if (rest !== 0) return null;
  for (let i = 0; i < values.length; i++) stock[i] -= paid[i];
  return paid;
}

const m = Number(data[0]);
const q = Number(data[1]);
setNotes(data.slice(2, 2 + m).map(Number));
let i = 2 + m;
const out = [];
for (let line = 0; line < q; line++) {
  if (data[i] === "in") {
    deposit(data.slice(i + 1, i + 1 + m).map(Number));
    i += 1 + m;
  } else {
    const paid = withdraw(Number(data[i + 1]));
    out.push(paid === null ? "-1" : paid.join(" "));
    i += 2;
  }
}
console.log(out.join("\n"));

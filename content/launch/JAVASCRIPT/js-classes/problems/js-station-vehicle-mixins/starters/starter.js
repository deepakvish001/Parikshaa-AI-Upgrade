class Vehicle {
  constructor(name) {
    this.name = name;
  }
  describe() {
    return this.name;
  }
  reset() {}
}

// Write the mixins Fuelled, Ticketed and Delayed here.
const Fuelled = (Base) => Base;
const Ticketed = (Base) => Base;
const Delayed = (Base) => Base;

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const mixin = { F: Fuelled, T: Ticketed, D: Delayed };
const made = new Map();
function classFor(letters) {
  if (!made.has(letters)) {
    let C = Vehicle;
    for (const c of letters) if (c !== "-") C = mixin[c](C);
    made.set(letters, C);
  }
  return made.get(letters);
}
const cars = [];
const out = [];
for (let i = 1; i <= q; i++) {
  const [op, a, b] = lines[i].split(" ");
  if (op === "new") {
    const C = classFor(b);
    cars.push(new C(a));
    continue;
  }
  const car = cars[a - 1];
  if (op === "has") out.push(["fuel", "sell", "late"].filter((m) => typeof car[m] === "function").join(" ") || "plain");
  else if (op === "show") out.push(car.describe());
  else if (op === "reset") car.reset();
  else if (typeof car[op] !== "function") out.push("none");
  else {
    const result = car[op](Number(b));
    out.push(op === "sell" ? (result ? "yes" : "no") : String(result));
  }
}
console.log(out.join("\n"));

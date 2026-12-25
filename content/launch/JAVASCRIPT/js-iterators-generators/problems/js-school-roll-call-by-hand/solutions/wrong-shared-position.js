const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class RollCall {
  constructor(first, step, last) {
    this.first = first;
    this.step = step;
    this.last = last;
  }

  [Symbol.iterator]() {
    const { step, last } = this;
    const roll = this;
    if (roll.at === undefined) roll.at = roll.first;
    return {
      next() {
        if (roll.at > last) return { value: undefined, done: true };
        const value = roll.at;
        roll.at += step;
        return { value, done: false };
      },
      [Symbol.iterator]() {
        return this;
      },
    };
  }
}

let pos = 0;
const word = () => data[pos++];
const num = () => Number(word());
const roll = new RollCall(num(), num(), num());
const generatorBase = Object.getPrototypeOf(function* () {}).prototype;
const slots = [];
const out = [];
function firstFew(source, k) {
  const got = [];
  for (const value of source) {
    got.push(value);
    if (got.length === k) break;
  }
  return got.length ? got.join(" ") : "none";
}
for (let q = num(); q > 0; q--) {
  const cmd = word();
  if (cmd === "take") {
    out.push(firstFew(roll, num()));
    continue;
  }
  const s = num();
  if (cmd === "make") {
    slots[s] = roll[Symbol.iterator]();
    if (generatorBase.isPrototypeOf(slots[s])) out.push("write next() yourself");
  } else if (cmd === "next") {
    const step = slots[s].next();
    out.push((step.value === undefined ? "-" : step.value) + " " + step.done);
  } else {
    out.push(firstFew(slots[s], num()));
  }
}
console.log(out.join("\n"));

function once(fn) {
  let done = false;
  let result;
  return function (...args) {
    if (!result) {
      done = true;
      result = fn(...args);
    }
    return result;
  };
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const n = data[at++];
const q = data[at++];
let runs = 0;
const counters = [null];
for (let i = 0; i < n; i++) {
  const c = data[at++];
  counters.push(
    once((plates, price) => {
      runs += 1;
      return plates * price - c;
    }),
  );
}
const out = [];
for (let k = 0; k < q; k++) {
  const bill = counters[data[at++]];
  const plates = data[at++];
  const price = data[at++];
  const value = bill(plates, price);
  out.push(value + " " + runs);
}
console.log(out.join("\n"));

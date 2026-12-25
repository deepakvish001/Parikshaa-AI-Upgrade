const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// halts[i] is the list of stations of train i + 1. Return the answers of the questions.
function sharedHalts(halts, x, y) {
  const sets = halts.map((h) => new Set(h));
  const done = new Map();
  return x.map((first, j) => {
    let a = Math.min(first, y[j]) - 1, b = Math.max(first, y[j]) - 1;
    const key = a * 100000 + b;
    let shared = done.get(key);
    if (shared === undefined) {
      if (halts[a].length > halts[b].length) [a, b] = [b, a];
      shared = 0;
      for (const s of halts[a]) if (sets[b].has(s)) shared++;
      done.set(key, shared);
    }
    return shared;
  });
}

const m = data[0], q = data[1];
let at = 2;
const halts = [];
for (let i = 0; i < m; i++) {
  halts.push(data.slice(at + 1, at + 1 + data[at]));
  at += data[at] + 1;
}
const x = [], y = [];
for (let j = 0; j < q; j++) {
  x.push(data[at + 2 * j]);
  y.push(data[at + 2 * j + 1]);
}
console.log(sharedHalts(halts, x, y).join("\n"));

// JavaScript has no ordered set. A Set keeps the different prices (in insertion order), and
// the smallest and the largest live in 2 variables. At the end the prices are sorted once,
// with (a, b) => a - b: the default sort() compares numbers as text and puts 120 before 90.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);
let pos = 1;
const prices = new Set();
let lo = Infinity;
let hi = 0;
const out = [];
for (let i = 0; i < m; i++) {
  const c = Number(data[pos++]);
  for (let j = 0; j < c; j++) {
    const p = Number(data[pos++]);
    if (!prices.has(p)) {
      prices.add(p);
      if (p < lo) lo = p;
      if (p > hi) hi = p;
    }
  }
  out.push(prices.size + " " + lo + " " + hi);
}
out.push([...prices].sort((a, b) => a - b).join(" "));
process.stdout.write(out.join("\n") + "\n");

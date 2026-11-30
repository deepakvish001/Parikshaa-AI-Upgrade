// The total is at most 2 * 10^14, below 2^53, so a plain Number adds it exactly; no BigInt needed.
// A strict > keeps the FIRST position of the largest amount.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let total = 0, best = -1, pos = 0;
for (let i = 0; i < n; i++) {
  const v = data[1 + i];
  total += v;
  if (v > best) {
    best = v;
    pos = i + 1;
  }
}
process.stdout.write(`${total}\n${best} ${pos}\n`);

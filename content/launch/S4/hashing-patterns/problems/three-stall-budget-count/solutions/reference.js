const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], T = data[1];
const a = data.slice(2, 2 + n);
// Every price, T and every T - a[j] - a[k] is below 2^53, so Numbers are exact keys.
const before = new Map();   // price -> stalls left of the middle stall j
let ways = 0;   // at most about 1.07 * 10^10, still exact as a Number
for (let j = 0; j < n; j++) {
  const rest = T - a[j];
  for (let k = j + 1; k < n; k++) {
    const c = before.get(rest - a[k]);
    if (c !== undefined) ways += c;
  }
  before.set(a[j], (before.get(a[j]) || 0) + 1);
}
process.stdout.write(ways + "\n");

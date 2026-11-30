const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// pre is the running total. Its size stays under 5 * 10^13, well inside the exact range of a
// JavaScript number (2^53). Before day 1 it is 0, and that start counts too.
let pre = 0;
let low = 0;
for (let i = 0; i < n; i++) {
  pre += Number(data[1 + i]);
  if (pre < low) low = pre;
}
// The balance after day i is S + pre. We need S + low >= 1, so S = 1 - low.
process.stdout.write(String(1 - low) + "\n");

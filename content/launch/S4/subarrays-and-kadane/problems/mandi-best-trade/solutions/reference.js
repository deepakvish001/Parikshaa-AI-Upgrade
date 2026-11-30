const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Kadane on the daily changes: cur = best profit of a trade that sells on day i.
// Not trading earns 0, so best starts at 0. Every value stays below 10^9.
let best = 0;
let cur = 0;
for (let i = 1; i < n; i++) {
  const d = Number(data[1 + i]) - Number(data[i]);
  if (cur < 0) {
    cur = d; // start fresh: buy yesterday instead
  } else {
    cur += d; // keep the same buy day
  }
  if (cur > best) best = cur;
}
process.stdout.write(best + "\n");

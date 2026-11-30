// Scores fit in a Number (|a_i| ≤ 10^9 < 2^53). Start from the first score, not from 0.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const out = new Array(n);
let best = Number(data[1]);
for (let i = 0; i < n; i++) {
  const x = Number(data[1 + i]);
  if (x > best) best = x;
  out[i] = best;
}
process.stdout.write(out.join(" ") + "\n");

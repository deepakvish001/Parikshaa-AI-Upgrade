const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// S can be 10^15 and a total can reach 2 * 10^14: both stay under 2^53, so plain numbers are exact.
const S = Number(data[1]);
const c = new Array(n);
for (let i = 0; i < n; i++) c[i] = Number(data[2 + i]);
let best = 0, l = 0, total = 0;
for (let r = 0; r < n; r++) {
  total += c[r]; // grow: day r joins on the right
  while (total > S) { // over budget: the leftmost day leaves
    total -= c[l];
    l++;
  }
  if (r - l + 1 > best) best = r - l + 1;
}
process.stdout.write(best + "\n");

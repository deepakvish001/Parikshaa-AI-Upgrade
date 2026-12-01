const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// S can be 10^15 and a total can reach 2 * 10^14: both stay under 2^53, so plain numbers are exact.
const S = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const NONE = n + 1; // "not found yet"
let best = NONE, l = 0, total = 0;
for (let r = 0; r < n; r++) {
  total += a[r]; // grow: day r joins on the right
  while (total >= S) { // reaches the target: record, then try a shorter window
    if (r - l + 1 < best) best = r - l + 1;
    total -= a[l];
    l++;
  }
}
process.stdout.write((best === NONE ? 0 : best) + "\n");

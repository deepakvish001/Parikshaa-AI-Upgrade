// A window sum is at most 2*10^5 * 2*10^9 = 4*10^14 in size, below 2^53, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const k = data[1];
const a = data.slice(2, 2 + n);
let s = 0;
for (let i = 0; i < k; i++) s += a[i];
let best = s;
let start = 1;
for (let i = k; i < n; i++) {
  s += a[i] - a[i - k];
  if (s > best) {
    best = s;
    start = i - k + 2;
  }
}
process.stdout.write(best + " " + start + "\n");

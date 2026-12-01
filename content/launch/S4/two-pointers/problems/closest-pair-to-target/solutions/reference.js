const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), t = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]); // already sorted
// Sums stay under 2 * 10^9 + 10^9, exact in a JavaScript number.
let bd = 4e9, bs = 0, bx = 0, by = 0;
let l = 0, r = n - 1;
while (l < r) {
  const s = a[l] + a[r];
  const d = Math.abs(s - t);
  // Smaller difference wins; on a tie the smaller sum, then the smaller first weight.
  if (d < bd || (d === bd && (s < bs || (s === bs && a[l] < bx)))) {
    bd = d; bs = s; bx = a[l]; by = a[r];
  }
  if (s < t) l++;
  else r--;
}
process.stdout.write(bd + " " + bx + " " + by + "\n");

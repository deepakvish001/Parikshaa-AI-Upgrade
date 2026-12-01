// Lengths are at most 2*10^9 and a sum of 2 at most 4*10^9, far below 2^53: plain numbers are exact.
// A Float64Array sorts by value (a plain array would sort as text).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = Float64Array.from(data.slice(1, 1 + n)).sort();
let out = "NO";
for (let i = n - 1; i >= 2; i--) {
  if (a[i - 2] + a[i - 1] > a[i]) {
    out = "YES\n" + a[i - 2] + " " + a[i - 1] + " " + a[i];
    break;
  }
}
process.stdout.write(out + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], x = data[1];
// Times up to 10^9 and sums up to 3 * 10^9 are exact in a Number; so is a count up to about 10^10.
const t = Float64Array.from(data.slice(2, 2 + n)).sort();   // typed array: sorts by value
let count = 0;
for (let i = 0; i + 2 < n; i++) {
  const need = x - t[i];
  let l = i + 1, r = n - 1;
  while (l < r) {
    if (t[l] + t[r] < need) {
      count += r - l;
      l++;
    } else {
      r--;
    }
  }
}
process.stdout.write(count + "\n");

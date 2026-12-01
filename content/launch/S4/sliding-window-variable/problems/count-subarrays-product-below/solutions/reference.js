const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), K = Number(data[1]);
// The window is a[left..right]; prod stays below K * 1000 = 10^9 and the count below
// 5 * 10^9, both exact in a JavaScript number (up to 2^53).
let left = 0;
let prod = 1;
let count = 0;
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
for (let right = 0; right < n; right++) {
  prod *= a[right];
  while (left <= right && prod >= K) { // left <= right: with K = 1 nothing is small enough
    prod /= a[left]; // exact: prod is a product of whole cards, a[left] divides it
    left++;
  }
  count += right - left + 1;
}
process.stdout.write(count + "\n");

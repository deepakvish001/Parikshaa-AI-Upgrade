const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), S = Number(data[1]);
// Totals stay at most 10^14 + 10^9 and the count at most 5 * 10^9: both exact in a JavaScript
// number (up to 2^53).
const r = new Array(n);
for (let i = 0; i < n; i++) r[i] = Number(data[2 + i]);
let left = 0, total = 0, count = 0;
for (let right = 0; right < n; right++) {
  total += r[right];
  while (total > S) { // an empty window totals 0 <= S, so this stops
    total -= r[left];
    left++;
  }
  count += right - left + 1;
}
process.stdout.write(count + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// low[i], high[i] is the range of day i (0-based). Return the smallest arrivals, or -1.
function fewestArrivals(n, x, y, low, high) {
  const lo = low.slice(), hi = high.slice();
  for (let i = n - 2; i >= 0; i--) {
    lo[i] = Math.max(lo[i], lo[i + 1] - x);
    hi[i] = Math.min(hi[i], hi[i + 1] + y);
  }
  for (let i = 0; i < n; i++) if (lo[i] > hi[i]) return -1;
  let count = hi[0], total = 0;
  for (let i = 1; i < n; i++) {
    const after = Math.min(Math.max(count, lo[i]), hi[i]);
    total += Math.max(0, after - count);
    count = after;
  }
  return total;
}

const [n, x, y] = data;
const low = [], high = [];
for (let i = 0; i < n; i++) {
  low.push(data[3 + 2 * i]);
  high.push(data[4 + 2 * i]);
}
console.log(String(fewestArrivals(n, x, y, low, high)));

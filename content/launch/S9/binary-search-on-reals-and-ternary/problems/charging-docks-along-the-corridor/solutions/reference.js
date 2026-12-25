const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest range.
function minRange(x, y, k) {
  let low = 0;
  for (const b of y) low = Math.max(low, b);
  let high = low + 2000001;
  const n = x.length;
  const right = new Float64Array(n), left = new Float64Array(n), order = new Int32Array(n);
  for (let it = 0; it < 55; it++) {
    const mid = (low + high) / 2;
    for (let i = 0; i < n; i++) {
      const h = Math.sqrt(mid * mid - y[i] * y[i]);
      right[i] = x[i] + h;
      left[i] = x[i] - h;
      order[i] = i;
    }
    order.sort((a, b) => right[a] - right[b]);
    let used = 0, last = -1e18;
    for (const i of order)
      if (left[i] > last) {
        used++;
        last = right[i];
      }
    if (used <= k) high = mid;
    else low = mid;
  }
  return high;
}

const [n, k] = data;
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
console.log(minRange(x, y, k).toFixed(9));

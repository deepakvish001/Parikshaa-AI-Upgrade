const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestRate(n, w, t) {
  let low = 0, high = 1000000;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    let carried = 100 * w[0] - mid * t[0];
    let left = n > 1 ? 0 : carried;
    for (let i = 1; i < n; i++) {
      const before = carried;
      carried = Math.max(carried, left) + 100 * w[i] - mid * t[i];
      left = before;
    }
    if (Math.max(carried, left) >= 0) low = mid;
    else high = mid - 1;
  }
  return low;
}

const n = data[0];
console.log(bestRate(n, data.slice(1, n + 1), data.slice(n + 1)));

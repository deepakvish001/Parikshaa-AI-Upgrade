const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const clampTo = (x, a, b) => (x < a ? a : x > b ? b : x);

function bestFinal(start, low, high, k, delta) {
  const n = delta.length;
  const shift = new Array(n + 1).fill(0), a = new Array(n + 1).fill(-1e18), b = new Array(n + 1).fill(1e18);
  for (let i = n - 1; i >= 0; i--) {
    shift[i] = delta[i] + shift[i + 1];
    a[i] = clampTo(low + shift[i + 1], a[i + 1], b[i + 1]);
    b[i] = clampTo(high + shift[i + 1], a[i + 1], b[i + 1]);
  }
  let best = -1, at = 0, rating = start;
  for (let first = 0; first + k <= n; first++) {
    const j = first + k;
    const total = clampTo(rating + shift[j], a[j], b[j]);
    if (total > best) {
      best = total;
      at = first + 1;
    }
    rating = clampTo(rating + delta[first], low, high);
  }
  return [best, at];
}

const [n, k, start, low, high] = data;
console.log(bestFinal(start, low, high, k, data.slice(5, 5 + n)).join(" "));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total points within T minutes.
function bestScore(T, a, p, b, q) {
  const best = new Array(T + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    for (let t = T; t >= a[i]; t--) {
      best[t] = Math.max(best[t], best[t - a[i]] + p[i]);
      if (t >= b[i]) best[t] = Math.max(best[t], best[t - b[i]] + q[i]);
    }
  }
  return best[T];
}

const column = (k) => Array.from({ length: data[0] }, (_, i) => data[2 + 4 * i + k]);
console.log(String(bestScore(data[1], column(0), column(1), column(2), column(3))));

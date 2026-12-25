const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// farms x[0..n-1], w[0..n-1]; godowns g[0..m-1], c[0..m-1]. Return the smallest total cost.
function leastCost(n, m, x, w, g, c) {
  const load = new Array(n + 1).fill(0), cart = new Array(n + 1).fill(0), base = new Array(n + 1);
  for (let i = 0; i < n; i++) load[i + 1] = load[i] + w[i];
  let dp = new Array(n + 1).fill(1e18);
  dp[0] = 0;
  for (let k = 0; k < m; k++) {
    for (let i = 0; i < n; i++) cart[i + 1] = cart[i] + w[i] * Math.abs(x[i] - g[k]);
    for (let p = 0; p <= n; p++) base[p] = dp[p] - cart[p];
    const room = c[k], fresh = new Array(n + 1);
    const fill = (lo, hi, first, last) => {
      if (lo > hi) return;
      const mid = (lo + hi) >> 1;
      let best = Infinity, pick = first;
      for (let p = first; p <= Math.min(mid, last); p++) {
        const over = load[mid] - load[p] - room;
        const value = over > 0 ? base[p] + over * over : base[p];
        if (value < best) { best = value; pick = p; }
      }
      fresh[mid] = best + cart[mid];
      fill(lo, mid - 1, first, pick);
      fill(mid + 1, hi, pick, last);
    };
    fill(0, n, 0, n);
    dp = fresh;
  }
  return dp[n];
}

const n = data[0], m = data[1];
const x = [], w = [], g = [], c = [];
for (let i = 0; i < n; i++) { x.push(data[2 + 2 * i]); w.push(data[3 + 2 * i]); }
for (let i = 0; i < m; i++) { g.push(data[2 + 2 * n + 2 * i]); c.push(data[3 + 2 * n + 2 * i]); }
console.log(String(leastCost(n, m, x, w, g, c)));

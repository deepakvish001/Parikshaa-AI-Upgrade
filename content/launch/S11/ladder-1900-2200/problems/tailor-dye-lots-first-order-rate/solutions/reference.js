const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minDyeCost(n, K, F, m, r) {
  const tree = Array.from({ length: 17 }, () => []);
  const lines = [];
  const dp = new Array(n + 1).fill(0);
  let total = 0;
  function make(part) {
    part.sort((x, y) => y[0] - x[0] || x[1] - y[1]);
    const h = [];
    for (const l of part) {
      if (h.length && h[h.length - 1][0] === l[0]) continue;
      while (h.length > 1) {
        const u = h[h.length - 2], v = h[h.length - 1];
        if ((l[1] - u[1]) * (u[0] - v[0]) <= (v[1] - u[1]) * (u[0] - l[0])) h.pop();
        else break;
      }
      h.push(l);
    }
    return { h, p: 0 };
  }
  for (let i = 1; i <= n; i++) {
    const j = i - 1;
    lines.push([r[j], dp[j] - r[j] * total]);
    for (let k = 0; k < 17 && i % (1 << k) === 0; k++) tree[k].push(make(lines.slice(i - (1 << k), i)));
    total += m[j];
    let lo = Math.max(0, i - K);
    let best = 1e18;
    while (lo < i) {
      let k = 0;
      while (k + 1 < 17 && lo % (2 << k) === 0 && lo + (2 << k) <= i) k++;
      const node = tree[k][lo >> k];
      const h = node.h;
      while (node.p + 1 < h.length && h[node.p + 1][0] * total + h[node.p + 1][1] <= h[node.p][0] * total + h[node.p][1]) node.p++;
      best = Math.min(best, h[node.p][0] * total + h[node.p][1]);
      lo += 1 << k;
    }
    dp[i] = best + F;
  }
  return dp[n];
}

const [n, K, F] = data;
const m = [], r = [];
for (let i = 0; i < n; i++) {
  m.push(data[3 + 2 * i]);
  r.push(data[4 + 2 * i]);
}
console.log(String(minDyeCost(n, K, F, m, r)));

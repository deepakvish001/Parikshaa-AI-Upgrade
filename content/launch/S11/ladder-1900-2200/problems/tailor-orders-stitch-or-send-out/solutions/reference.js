const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minCost(n, t, w, f) {
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => t[x] * w[y] - t[y] * w[x]);
  const total = t.reduce((s, x) => s + x, 0);
  const best = new Array(total + 1).fill(1e18);
  best[0] = 0;
  let used = 0;
  for (const i of order) {
    used += t[i];
    for (let hour = used; hour >= 0; hour--) {
      let value = best[hour] + f[i];
      if (hour >= t[i]) value = Math.min(value, best[hour - t[i]] + w[i] * hour);
      best[hour] = value;
    }
  }
  return best.reduce((s, x) => Math.min(s, x), 1e18);
}

const n = data[0];
const t = [], w = [], f = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 3 * i]);
  w.push(data[2 + 3 * i]);
  f.push(data[3 + 3 * i]);
}
console.log(String(minCost(n, t, w, f)));

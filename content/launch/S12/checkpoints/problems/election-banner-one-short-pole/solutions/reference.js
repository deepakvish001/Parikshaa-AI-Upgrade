const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestBanner(h) {
  const n = h.length;
  const before = [];
  const after = [];
  const order = [];
  for (let i = 0; i < n; i++) {
    before.push(i - 1);
    after.push(i + 1);
    order.push(i);
  }
  order.sort((x, y) => h[y] - h[x] || y - x);
  let best = 0;
  for (const j of order) {
    const a = before[j];
    const c = after[j];
    const aa = a >= 0 ? before[a] : -1;
    const cc = c < n ? after[c] : n;
    for (const width of [c - aa - 1, cc - a - 1]) {
      if (width >= 2) best = Math.max(best, width * h[j]);
    }
    if (a >= 0) after[a] = c;
    if (c < n) before[c] = a;
  }
  return best;
}

console.log(String(bestBanner(data.slice(1, data[0] + 1))));

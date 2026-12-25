const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function drainHeights(xs, ys, asks) {
  const pts = xs.map((x, i) => [x, ys[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const low = [];
  for (const p of pts) {
    if (low.length && low[low.length - 1][0] === p[0]) continue;
    while (low.length >= 2) {
      const a = low[low.length - 2];
      const b = low[low.length - 1];
      const l = (b[0] - a[0]) * (p[1] - a[1]);
      const r = (b[1] - a[1]) * (p[0] - a[0]);
      let turn = l - r;
      if (Math.abs(turn) < 1e6) {
        turn = Number(BigInt(b[0] - a[0]) * BigInt(p[1] - a[1]) - BigInt(b[1] - a[1]) * BigInt(p[0] - a[0]));
      }
      if (turn > 0) break;
      low.pop();
    }
    low.push(p);
  }
  return asks.map((X) => {
    let lo = 0;
    let hi = low.length;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (low[mid][0] <= X) lo = mid;
      else hi = mid;
    }
    const a = low[lo];
    if (a[0] === X) return a[1];
    const b = low[lo + 1];
    return a[1] + ((b[1] - a[1]) * (X - a[0])) / (b[0] - a[0]);
  });
}

const n = data[0];
const xs = [];
const ys = [];
for (let i = 0; i < n; i++) {
  xs.push(data[2 + 2 * i]);
  ys.push(data[3 + 2 * i]);
}
console.log(drainHeights(xs, ys, data.slice(2 + 2 * n)).join("\n"));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function atMost(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function safeScore(m, k, bold, sure) {
  const n = bold.length;
  const up = Float64Array.from(bold).sort();
  const low = Float64Array.from(sure).sort();
  const pre = [0], top = [0];
  for (let i = 0; i < n; i++) {
    pre.push(pre[i] + up[i]);
    top.push(top[i] + low[n - 1 - i]);
  }
  let best = 0;
  for (let j = -1; j < n; j++) {
    const t = j < 0 ? 0 : up[j];
    const i = atMost(up, t);
    const c = Math.min(m, n - atMost(low, t));
    best = Math.max(best, pre[i] + t * (n - i) - k * t + top[c] - c * t);
  }
  return best;
}

const [n, m, k] = data;
const bold = [], sure = [];
for (let i = 0; i < n; i++) {
  bold.push(data[3 + 2 * i]);
  sure.push(data[4 + 2 * i]);
}
console.log(safeScore(m, k, bold, sure));

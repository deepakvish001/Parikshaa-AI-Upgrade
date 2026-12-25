const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Customer i has window l[i]..r[i] and needs p[i] minutes. Return [served, t].
function bestBreak(n, T, d, l, r, p) {
  const last = T - d;
  const lows = [];
  const highs = [];
  for (let i = 0; i < n; i++) {
    const lo = Math.max(0, r[i] - p[i] - d + 1);
    const hi = Math.min(last, l[i] + p[i] - 1);
    if (lo <= hi) {
      lows.push(lo);
      highs.push(hi + 1);
    }
  }
  const begins = Int32Array.from(lows).sort();
  const ends = Int32Array.from(highs).sort();
  const m = ends.length;
  let lost = n + 1;
  let when = 0;
  let opened = 0;
  let closed = 0;
  for (let k = -1; k < m; k++) {
    const t = k < 0 ? 0 : ends[k];
    if (t > last) break;
    while (opened < m && begins[opened] <= t) opened++;
    while (closed < m && ends[closed] <= t) closed++;
    if (opened - closed < lost) {
      lost = opened - closed;
      when = t;
    }
  }
  return [n - lost, when];
}

const [n, T, d] = data;
const l = [];
const r = [];
const p = [];
for (let i = 0; i < n; i++) {
  l.push(data[3 + 3 * i]);
  r.push(data[4 + 3 * i]);
  p.push(data[5 + 3 * i]);
}
console.log(bestBreak(n, T, d, l, r, p).join(" "));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// job i takes d[i - 1] days; job b[j] waits for job a[j]. Return the days needed for all jobs.
function finishDay(d, a, b) {
  const n = d.length;
  const out = Array.from({ length: n + 1 }, () => []);
  const waiting = new Array(n + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    out[a[i]].push(b[i]);
    waiting[b[i]]++;
  }
  const start = new Array(n + 1).fill(0);
  const order = [];
  for (let u = 1; u <= n; u++) if (waiting[u] === 0) order.push(u);
  let best = 0;
  for (let at = 0; at < order.length; at++) {
    const u = order[at];
    const end = start[u] + d[u - 1];
    best = Math.max(best, end);
    for (const v of out[u]) {
      start[v] = Math.max(start[v], end);
      if (--waiting[v] === 0) order.push(v);
    }
  }
  return best;
}

const n = data[0];
const m = data[1];
const d = data.slice(2, 2 + n);
const a = [];
const b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + n + 2 * i]);
  b.push(data[3 + n + 2 * i]);
}
console.log(finishDay(d, a, b));

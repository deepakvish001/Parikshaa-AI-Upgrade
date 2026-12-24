const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// job i takes d[i - 1] days; b[j] waits for a[j]. Return the jobs on every longest chain, increasing.
function mustJobs(d, a, b) {
  const n = d.length;
  const out = Array.from({ length: n + 1 }, () => []);
  const waiting = new Array(n + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    out[a[i]].push(b[i]);
    waiting[b[i]]++;
  }
  const order = [];
  for (let u = 1; u <= n; u++) if (waiting[u] === 0) order.push(u);
  const start = new Array(n + 1).fill(0);
  const tail = new Array(n + 1).fill(0);
  for (let at = 0; at < order.length; at++) {
    const u = order[at];
    for (const v of out[u]) {
      start[v] = Math.max(start[v], start[u] + d[u - 1]);
      if (--waiting[v] === 0) order.push(v);
    }
  }
  let longest = 0;
  for (let at = n - 1; at >= 0; at--) {
    const u = order[at];
    for (const v of out[u]) tail[u] = Math.max(tail[u], tail[v]);
    tail[u] += d[u - 1];
    longest = Math.max(longest, start[u] + tail[u]);
  }
  const critical = order.filter((u) => start[u] + tail[u] === longest);
  critical.sort((x, y) => start[x] - start[y]);
  const found = [];
  let reach = 0;
  for (let i = 0; i < critical.length; i++) {
    const u = critical[i];
    const end = start[u] + d[u - 1];
    const later = i + 1 < critical.length ? start[critical[i + 1]] : longest;
    if (reach <= start[u] && end <= later) found.push(u);
    reach = Math.max(reach, end);
  }
  return found.sort((x, y) => x - y);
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
const found = mustJobs(d, a, b);
console.log(found.length);
console.log(found.join(" "));

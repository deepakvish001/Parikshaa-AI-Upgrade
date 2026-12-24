const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function heapPush(h, x) {
  let i = h.length;
  h.push(x);
  while (i > 0 && h[(i - 1) >> 1] > x) { h[i] = h[(i - 1) >> 1]; i = (i - 1) >> 1; }
  h[i] = x;
}
function heapPop(h) {
  const top = h[0];
  const x = h.pop();
  if (h.length) {
    let i = 0;
    for (;;) {
      let c = 2 * i + 1;
      if (c >= h.length) break;
      if (c + 1 < h.length && h[c + 1] < h[c]) c++;
      if (h[c] >= x) break;
      h[i] = h[c];
      i = c;
    }
    h[i] = x;
  }
  return top;
}
// t[i], d[i] belong to room i + 1; rules holds [u, v]. Return the value or -1.
function smallestLateness(t, d, rules) {
  const n = t.length;
  const byDue = d.map((_, i) => i).sort((a, b) => d[b] - d[a]);
  const rank = new Int32Array(n);
  byDue.forEach((room, i) => { rank[room] = i; });
  const before = Array.from({ length: n }, () => []);
  const later = new Int32Array(n);
  for (const [u, v] of rules) { before[v - 1].push(u - 1); later[u - 1]++; }
  const open = [];
  let hour = 0, worst = 0, placed = 0;
  for (let i = 0; i < n; i++) {
    hour += t[i];
    if (later[i] === 0) heapPush(open, rank[i]);
  }
  while (open.length) {
    const room = byDue[heapPop(open)];
    if (hour - d[room] > worst) worst = hour - d[room];
    hour -= t[room];
    placed++;
    for (const u of before[room]) if (--later[u] === 0) heapPush(open, rank[u]);
  }
  return placed === n ? worst : -1;
}

const n = data[0], m = data[1];
const t = data.slice(2, 2 + n);
const d = data.slice(2 + n, 2 + 2 * n);
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + 2 * n + 2 * i], data[3 + 2 * n + 2 * i]]);
console.log(String(smallestLateness(t, d, rules)));

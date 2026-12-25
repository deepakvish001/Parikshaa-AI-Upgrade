const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the start bay of nozzle i+1. changes holds [i, y]. Return one K per change.
function longestRides(m, p, changes) {
  let size = 1;
  while (size < m) size *= 2;
  const cnt = new Int32Array(m), start = p.slice(), out = [];
  for (const bay of p) cnt[bay - 1]++;
  const sum = new Int32Array(2 * size), pre = new Int32Array(2 * size);
  const suf = new Int32Array(2 * size), best = new Int32Array(2 * size);
  const leaf = (node, v) => {
    sum[node] = v;
    pre[node] = suf[node] = best[node] = Math.max(v, 0);
  };
  const join = (node) => {
    const a = 2 * node, b = a + 1;
    sum[node] = sum[a] + sum[b];
    pre[node] = Math.max(pre[a], sum[a] + pre[b]);
    suf[node] = Math.max(suf[b], sum[b] + suf[a]);
    best[node] = Math.max(best[a], best[b], suf[a] + pre[b]);
  };
  for (let x = 0; x < m; x++) leaf(size + x, cnt[x] - 1);
  for (let node = size - 1; node > 0; node--) join(node);
  const move = (x, d) => {
    cnt[x] += d;
    leaf(size + x, cnt[x] - 1);
    for (let node = (size + x) >> 1; node > 0; node >>= 1) join(node);
  };
  for (const [i, y] of changes) {
    move(start[i - 1] - 1, -1);
    move(y - 1, 1);
    start[i - 1] = y;
    out.push(Math.max(best[1], pre[1] + suf[1]));
  }
  return out;
}

const [m, n, q] = data;
const p = data.slice(3, 3 + n);
const changes = [];
for (let c = 0; c < q; c++) changes.push([data[3 + n + 2 * c], data[4 + n + 2 * c]]);
console.log(longestRides(m, p, changes).join("\n"));

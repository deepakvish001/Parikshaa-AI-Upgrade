const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[1..n] codes, p[2..n] parents; question i is u[i], v[i], k[i]. Return the codes of every question.
function crowdedCodes(n, c, p, q, u, v, k) {
  const TOP = 1000000000, LOG = 15;
  const L = new Int32Array(950005), R = new Int32Array(950005), num = new Int32Array(950005);
  let used = 1;
  function add(old, lo, hi, value) {
    const node = used++;
    L[node] = L[old];
    R[node] = R[old];
    num[node] = num[old] + 1;
    if (lo < hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (value <= mid) L[node] = add(L[old], lo, mid, value);
      else R[node] = add(R[old], mid + 1, hi, value);
    }
    return node;
  }
  function collect(x, y, z, w, lo, hi, need, found) {
    if (num[x] + num[y] - num[z] - num[w] <= need) return;
    if (lo === hi) {
      found.push(lo);
      return;
    }
    const mid = Math.floor((lo + hi) / 2);
    collect(L[x], L[y], L[z], L[w], lo, mid, need, found);
    collect(R[x], R[y], R[z], R[w], mid + 1, hi, need, found);
  }
  const root = new Int32Array(n + 1), depth = new Int32Array(n + 1);
  const up = [];
  for (let bit = 0; bit < LOG; bit++) up.push(new Int32Array(n + 1).fill(1));
  for (let i = 1; i <= n; i++) {
    up[0][i] = p[i] || 1;
    for (let bit = 1; bit < LOG; bit++) up[bit][i] = up[bit - 1][up[bit - 1][i]];
    depth[i] = depth[p[i]] + 1;
    root[i] = add(root[p[i]], 1, TOP, c[i]);
  }
  const answers = [];
  for (let i = 0; i < q; i++) {
    let a = u[i], b = v[i];
    if (depth[a] < depth[b]) [a, b] = [b, a];
    const steps = depth[a] - depth[b];
    for (let bit = 0; bit < LOG; bit++) if ((steps >> bit) & 1) a = up[bit][a];
    for (let bit = LOG - 1; bit >= 0; bit--) {
      if (up[bit][a] !== up[bit][b]) {
        a = up[bit][a];
        b = up[bit][b];
      }
    }
    const m = a === b ? a : up[0][a];
    const size = depth[u[i]] + depth[v[i]] - 2 * depth[m] + 1;
    const found = [];
    collect(root[u[i]], root[v[i]], root[m], root[p[m]], 1, TOP, Math.floor(size / k[i]), found);
    answers.push(found);
  }
  return answers;
}

const [n, q] = data;
const c = [0, ...data.slice(2, 2 + n)], p = [0, 0, ...data.slice(2 + n, 1 + 2 * n)];
const u = [], v = [], k = [];
for (let at = 1 + 2 * n, i = 0; i < q; i++) {
  u.push(data[at++]);
  v.push(data[at++]);
  k.push(data[at++]);
}
console.log(crowdedCodes(n, c, p, q, u, v, k).map((found) => [found.length, ...found].join(" ")).join("\n"));

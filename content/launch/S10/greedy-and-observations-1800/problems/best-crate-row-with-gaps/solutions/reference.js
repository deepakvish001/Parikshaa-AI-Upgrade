const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const hg = [], he = [], hi = [];
function better(x, y) { return hg[x] !== hg[y] ? hg[x] > hg[y] : he[x] < he[y]; }
function swp(x, y) {
  for (const h of [hg, he, hi]) { const t = h[x]; h[x] = h[y]; h[y] = t; }
}
function push(g, e, i) {
  let c = hg.length;
  hg.push(g); he.push(e); hi.push(i);
  while (c && better(c, (c - 1) >> 1)) { swp(c, (c - 1) >> 1); c = (c - 1) >> 1; }
}
function pop() {
  swp(0, hg.length - 1);
  hg.pop(); he.pop(); hi.pop();
  let c = 0;
  for (;;) {
    let b = c;
    const l = 2 * c + 1;
    if (l < hg.length && better(l, b)) b = l;
    if (l + 1 < hg.length && better(l + 1, b)) b = l + 1;
    if (b === c) return;
    swp(b, c);
    c = b;
  }
}
// Return the grades of the best choice, or [] when k crates cannot be chosen.
function bestRow(k, a, d) {
  const n = a.length;
  const chain = new Int32Array(n), after = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    chain[i] = 1 + after[Math.min(n, i + d[i])];
    after[i] = Math.max(after[i + 1], chain[i]);
  }
  if (after[0] < k) return [];
  const ready = Array.from({ length: k + 1 }, () => []);
  for (let i = 0; i < n; i++) ready[Math.min(k, chain[i])].push(i);
  const row = [];
  let start = 0;
  for (let need = k; need >= 1; need--) {
    for (const i of ready[need]) push(a[i], i + d[i], i);
    while (hi[0] < start) pop();
    row.push(hg[0]);
    start = he[0];
    pop();
  }
  return row;
}

const n = data[0], k = data[1];
const row = bestRow(k, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n));
console.log(row.length ? row.join(" ") : "-1");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ropes[i] = [u, v] is rope i + 1.
function countBlocks(n, ropes) {
  const m = ropes.length;
  const root = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1), log = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) root[i] = i;
  const us = new Int32Array(m + 1), vs = new Int32Array(m + 1);
  ropes.forEach(([u, v], i) => { us[i + 1] = u; vs[i + 1] = v; });
  let groups = n, top = 0;
  const join = (i) => {
    let a = us[i], b = vs[i];
    while (root[a] !== a) a = root[a];
    while (root[b] !== b) b = root[b];
    if (a === b) return;
    if (size[a] < size[b]) { const t = a; a = b; b = t; }
    root[b] = a;
    size[a] += size[b];
    log[top++] = b;
    groups--;
  };
  const add = (lo, hi) => { for (let i = lo; i <= hi; i++) join(i); };
  const undo = (mark) => {
    while (top > mark) {
      const b = log[--top];
      size[root[b]] -= size[b];
      root[b] = b;
      groups++;
    }
  };
  const first = new Int32Array(m + 1), last = new Int32Array(m + 1);
  const lower = (lo, hi, rlo, rhi) => {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1, start = top;
    add(mid, Math.min(hi, rlo) - 1);
    let r = Math.max(rlo, mid) - 1;
    while (groups > 1 && r < Math.min(rhi, m)) join(++r);
    first[mid] = groups === 1 ? r : m + 1;
    undo(start);
    if (lo < mid) add(Math.max(mid - 1, 1), Math.min(hi, rlo) - 1);
    lower(lo, mid - 1, rlo, first[mid]);
    undo(start);
    if (mid < hi) add(Math.max(rlo, hi), first[mid] - 1);
    lower(mid + 1, hi, first[mid], rhi);
    undo(start);
  };
  const upper = (lo, hi, rlo, rhi) => {
    if (lo > hi) return;
    const mid = (lo + hi) >> 1, start = top;
    add(lo, mid - 1);
    let r = rhi;
    const low = Math.max(rlo, mid - 1);
    while (groups > 1 && r > low) join(r--);
    last[mid] = groups === 1 ? r : mid - 1;
    undo(start);
    if (lo < mid) add(last[mid] + 1, rhi);
    upper(lo, mid - 1, rlo, last[mid]);
    undo(start);
    if (mid < hi) add(lo, mid);
    upper(mid + 1, hi, last[mid], rhi);
    undo(start);
  };
  lower(1, m, 1, m + 1);
  upper(1, m, 0, m);
  let total = 0;
  for (let l = 1; l <= m; l++) total += Math.max(0, last[l] - Math.max(first[l], l) + 1);
  return total;
}

const [n, m] = data;
const ropes = [];
for (let i = 0; i < m; i++) ropes.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(countBlocks(n, ropes));

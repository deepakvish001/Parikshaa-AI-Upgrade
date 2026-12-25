const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] is edition 0. Order i is t[i], v[i], x[i], y[i], z[i]. Return the totals of kind 3.
function ledgerSums(n, a, q, t, v, x, y, z) {
  const L = new Int32Array(2500005), R = new Int32Array(2500005), total = new Float64Array(2500005);
  let used = 1;
  function make(l, r, s) {
    L[used] = l;
    R[used] = r;
    total[used] = s;
    return used++;
  }
  const join = (l, r) => make(l, r, total[l] + total[r]);
  function build(lo, hi) {
    if (lo === hi) return make(0, 0, a[lo - 1]);
    const mid = (lo + hi) >> 1;
    return join(build(lo, mid), build(mid + 1, hi));
  }
  function put(old, lo, hi, pos, w) {
    if (lo === hi) return make(0, 0, w);
    const mid = (lo + hi) >> 1;
    if (pos <= mid) return join(put(L[old], lo, mid, pos, w), R[old]);
    return join(L[old], put(R[old], mid + 1, hi, pos, w));
  }
  function paste(base, source, lo, hi, first, last) {
    if (last < lo || hi < first) return base;
    if (first <= lo && hi <= last) return source;
    const mid = (lo + hi) >> 1;
    return join(paste(L[base], L[source], lo, mid, first, last), paste(R[base], R[source], mid + 1, hi, first, last));
  }
  function read(node, lo, hi, first, last) {
    if (last < lo || hi < first) return 0;
    if (first <= lo && hi <= last) return total[node];
    const mid = (lo + hi) >> 1;
    return read(L[node], lo, mid, first, last) + read(R[node], mid + 1, hi, first, last);
  }
  const root = [build(1, n)], answers = [];
  for (let i = 0; i < q; i++) {
    const base = root[v[i]];
    if (t[i] === 1) root.push(put(base, 1, n, x[i], y[i]));
    else if (t[i] === 2) root.push(paste(base, root[x[i]], 1, n, y[i], z[i]));
    else answers.push(read(base, 1, n, x[i], y[i]));
  }
  return answers;
}

let at = 0;
const n = data[at++], q = data[at++];
const a = data.slice(at, at + n);
at += n;
const t = [], v = [], x = [], y = [], z = [];
for (let i = 0; i < q; i++) {
  t.push(data[at++]);
  v.push(data[at++]);
  x.push(data[at++]);
  y.push(data[at++]);
  z.push(t[i] === 2 ? data[at++] : 0);
}
console.log(ledgerSums(n, a, q, t, v, x, y, z).join("\n"));

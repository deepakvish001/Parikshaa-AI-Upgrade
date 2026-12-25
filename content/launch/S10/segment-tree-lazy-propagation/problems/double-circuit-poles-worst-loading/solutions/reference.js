const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops holds [kind, c, l, r, x], with c or x equal to 0 where unused. Return the triples of type 4.
function worstLoading(n, a, b, ops) {
  const size = 4 * n;
  const m1 = new Float64Array(size), m2 = new Float64Array(size), mt = new Float64Array(size);
  const tag = new Array(size).fill(null);
  function pull(v) {
    m1[v] = Math.max(m1[2 * v], m1[2 * v + 1]);
    m2[v] = Math.max(m2[2 * v], m2[2 * v + 1]);
    mt[v] = Math.max(mt[2 * v], mt[2 * v + 1]);
  }
  function build(v, lo, hi) {
    if (lo === hi) {
      m1[v] = a[lo];
      m2[v] = b[lo];
      mt[v] = a[lo] + b[lo];
      return;
    }
    const mid = (lo + hi) >> 1;
    build(2 * v, lo, mid);
    build(2 * v + 1, mid + 1, hi);
    pull(v);
  }
  function apply(v, g) {
    const [s, d, u, e] = g;
    const old = [m1[v], m2[v]];
    const total = s !== u ? mt[v] : 2 * old[s];
    m1[v] = old[s] + d;
    m2[v] = old[u] + e;
    mt[v] = total + d + e;
    const t = tag[v] || [0, 0, 1, 0];
    const first = [[t[0], t[1]], [t[2], t[3]]];
    tag[v] = [first[s][0], first[s][1] + d, first[u][0], first[u][1] + e];
  }
  function push(v) {
    if (tag[v] === null) return;
    apply(2 * v, tag[v]);
    apply(2 * v + 1, tag[v]);
    tag[v] = null;
  }
  function update(v, lo, hi, l, r, g) {
    if (l <= lo && hi <= r) return apply(v, g);
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) update(2 * v, lo, mid, l, r, g);
    if (r > mid) update(2 * v + 1, mid + 1, hi, l, r, g);
    pull(v);
  }
  function query(v, lo, hi, l, r, best) {
    if (l <= lo && hi <= r) {
      best[0] = Math.max(best[0], m1[v]);
      best[1] = Math.max(best[1], m2[v]);
      best[2] = Math.max(best[2], mt[v]);
      return;
    }
    push(v);
    const mid = (lo + hi) >> 1;
    if (l <= mid) query(2 * v, lo, mid, l, r, best);
    if (r > mid) query(2 * v + 1, mid + 1, hi, l, r, best);
  }
  build(1, 0, n - 1);
  const out = [];
  for (const [kind, c, l, r, x] of ops) {
    if (kind === 4) {
      const best = [-Infinity, -Infinity, -Infinity];
      query(1, 0, n - 1, l - 1, r - 1, best);
      out.push(best);
      continue;
    }
    let g;
    if (kind === 1) g = [0, c === 1 ? x : 0, 1, c === 2 ? x : 0];
    else if (kind === 2) g = [1, 0, 0, 0];
    else g = c === 1 ? [1, 0, 1, 0] : [0, 0, 0, 0];
    update(1, 0, n - 1, l - 1, r - 1, g);
  }
  return out;
}

const n = data[0], q = data[1];
const a = data.slice(2, 2 + n);
const b = data.slice(2 + n, 2 + 2 * n);
let at = 2 + 2 * n;
const ops = [];
for (let i = 0; i < q; i++) {
  const kind = data[at++];
  const c = kind === 1 || kind === 3 ? data[at++] : 0;
  const l = data[at++], r = data[at++];
  const x = kind === 1 ? data[at++] : 0;
  ops.push([kind, c, l, r, x]);
}
console.log(worstLoading(n, a, b, ops).map((row) => row.join(" ")).join("\n"));

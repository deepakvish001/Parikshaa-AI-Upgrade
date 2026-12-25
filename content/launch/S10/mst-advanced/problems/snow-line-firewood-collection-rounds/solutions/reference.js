const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a, u, v, w, type, x, y start at index 0; villages are 1..n.
// Return the answers of the type 2 events in order.
function collectWood(n, m, q, a, u, v, w, type, x, y) {
  const dsu = [], head = [], tail = [], nxt = [], after = [];
  for (let t = 0; t <= n; t++) {
    dsu.push(t);
    head.push(t);
    tail.push(t);
    nxt.push(0);
    after.push(2e9);
  }
  const find = (t) => {
    while (dsu[t] !== t) t = dsu[t] = dsu[dsu[t]];
    return t;
  };
  const join = (p, r, weight) => {
    after[tail[p]] = weight;
    nxt[tail[p]] = head[r];
    tail[p] = tail[r];
    dsu[r] = p;
  };
  const roads = [...Array(m).keys()].sort((i, j) => w[i] - w[j]);
  for (const i of roads) {
    const p = find(u[i]), r = find(v[i]);
    if (p !== r) join(p, r, w[i]);
  }
  const first = find(1);
  for (let t = 1; t <= n; t++) if (find(t) === t && t !== first) join(first, t, 2e9);
  const pos = new Int32Array(n + 1), order = [];
  for (let t = head[first]; t; t = nxt[t]) {
    pos[t] = order.length;
    order.push(t);
  }
  const table = [order.slice(0, -1).map((t) => after[t])];
  for (let step = 1; 2 * step <= n - 1; step *= 2) {
    const row = table[table.length - 1];
    const up = new Array(row.length - step);
    for (let i = 0; i < up.length; i++) up[i] = Math.max(row[i], row[i + step]);
    table.push(up);
  }
  const stock = order.map((t) => a[t - 1]);
  const full = [];
  for (let i = 0; i < n; i++) if (stock[i]) full.push(i);
  const lower = (value) => {
    let lo = 0, hi = full.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (full[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const out = [];
  for (let i = 0; i < q; i++) {
    const p = pos[x[i]];
    if (type[i] === 1) {
      if (stock[p] === 0) full.splice(lower(p), 0, p);
      stock[p] += y[i];
      continue;
    }
    let left = p, right = p;
    for (let k = table.length - 1; k >= 0; k--) {
      const step = 1 << k;
      if (left >= step && table[k][left - step] <= y[i]) left -= step;
      if (right < table[k].length && table[k][right] <= y[i]) right += step;
    }
    const lo = lower(left), hi = lower(right + 1);
    let total = 0;
    for (let j = lo; j < hi; j++) {
      total += stock[full[j]];
      stock[full[j]] = 0;
    }
    full.splice(lo, hi - lo);
    out.push(total);
  }
  return out;
}

const [n, m, q] = data;
const a = data.slice(3, 3 + n);
const u = [], v = [], w = [], type = [], x = [], y = [];
let at = 3 + n;
for (let i = 0; i < m; i++, at += 3) {
  u.push(data[at]);
  v.push(data[at + 1]);
  w.push(data[at + 2]);
}
for (let i = 0; i < q; i++, at += 3) {
  type.push(data[at]);
  x.push(data[at + 1]);
  y.push(data[at + 2]);
}
console.log(collectWood(n, m, q, a, u, v, w, type, x, y).join("\n"));

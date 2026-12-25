const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Sari i has border colours u[i], v[i] and fabric f[i]. Return the ring (1-based) or [].
function borderRing(n, u, v, f) {
  const m = u.length;
  const byFabric = Array.from({ length: 40001 }, () => []);
  const ends = Array.from({ length: n + 1 }, () => []);
  for (let e = 0; e < m; e++) byFabric[f[e]].push(e);
  for (const bucket of byFabric)
    for (const e of bucket) {
      ends[u[e]].push(2 * e);
      ends[v[e]].push(2 * e + 1);
    }
  const parent = new Int32Array(m).map((_, i) => i);
  const mate = new Int32Array(2 * m);
  const root = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  for (const row of ends) {
    if (row.length % 2) return [];
    const half = row.length / 2;
    for (let k = 0; k < half; k++) {
      const a = row[k];
      const b = row[k + half];
      if (f[a >> 1] === f[b >> 1]) return [];
      mate[a] = b;
      mate[b] = a;
      parent[root(a >> 1)] = root(b >> 1);
    }
  }
  for (const row of ends) {
    if (!row.length) continue;
    const a = row[0];
    for (const c of row) {
      if (root(a >> 1) === root(c >> 1)) continue;
      const b = mate[a];
      const d = mate[c];
      const straight = f[a >> 1] !== f[c >> 1] && f[b >> 1] !== f[d >> 1];
      const x = straight ? c : d;
      const y = straight ? d : c;
      mate[a] = x;
      mate[x] = a;
      mate[b] = y;
      mate[y] = b;
      parent[root(a >> 1)] = root(c >> 1);
    }
  }
  for (let e = 0; e < m; e++) if (root(e) !== root(0)) return [];
  const order = [];
  let end = 0;
  for (let i = 0; i < m; i++) {
    order.push((end >> 1) + 1);
    end = mate[end ^ 1];
  }
  return order;
}

const n = data[0];
const m = data[1];
const u = [];
const v = [];
const f = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  f.push(data[4 + 3 * i]);
}
const order = borderRing(n, u, v, f);
console.log(order.length ? order.join(" ") : "-1");

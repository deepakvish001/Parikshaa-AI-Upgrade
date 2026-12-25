const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] belong to the line above pole i (i = 2..n). Return one total per list of poles.
function backupCable(n, parent, length, lists) {
  const LOG = 16;
  const size = new Array(n + 1).fill(1), slot = new Array(n + 1).fill(1);
  const depth = new Array(n + 1).fill(0), order = new Array(n + 1).fill(0);
  const dist = new Array(n + 1).fill(0), where = new Array(n + 1).fill(0);
  const listed = new Array(n + 1).fill(false);
  const jump = [new Array(n + 1).fill(1)];
  for (let v = n; v >= 2; v--) size[parent[v]] += size[v];
  for (let v = 2; v <= n; v++) {
    const p = parent[v];
    depth[v] = depth[p] + 1;
    dist[v] = dist[p] + length[v];
    order[v] = slot[p];
    slot[p] += size[v];
    slot[v] = order[v] + 1;
    jump[0][v] = p;
  }
  for (let k = 1; k < LOG; k++) jump.push(jump[k - 1].map((mid) => jump[k - 1][mid]));
  const meet = (x, y) => {
    if (depth[x] < depth[y]) [x, y] = [y, x];
    const steps = depth[x] - depth[y];
    for (let k = 0; k < LOG; k++) if ((steps >> k) & 1) x = jump[k][x];
    if (x === y) return x;
    for (let k = LOG - 1; k >= 0; k--) {
      if (jump[k][x] !== jump[k][y]) {
        x = jump[k][x];
        y = jump[k][y];
      }
    }
    return jump[0][x];
  };
  const offer = (t, d, s) => {
    if (s === 0) return;
    if (s === t.s1) {
      t.d1 = Math.min(t.d1, d);
    } else if (d < t.d1) {
      t.d2 = t.d1; t.s2 = t.s1;
      t.d1 = d; t.s1 = s;
    } else if (d < t.d2) {
      t.d2 = d; t.s2 = s;
    }
  };
  const byOrder = (x, y) => order[x] - order[y];
  return lists.map((poles) => {
    const ranked = [...poles].sort(byOrder);
    const set = new Set(ranked);
    for (let i = 0; i + 1 < ranked.length; i++) set.add(meet(ranked[i], ranked[i + 1]));
    const nodes = [...set].sort(byOrder);
    for (const v of poles) listed[v] = true;
    const up = [0];
    const near = nodes.map(() => ({ d1: Infinity, d2: Infinity, s1: 0, s2: 0 }));
    nodes.forEach((v, i) => {
      where[v] = i;
      if (listed[v]) offer(near[i], 0, v);
      if (i) up[i] = where[meet(nodes[i - 1], v)];
    });
    for (let i = nodes.length - 1; i > 0; i--) {
      const p = up[i];
      const gap = dist[nodes[i]] - dist[nodes[p]];
      offer(near[p], near[i].d1 + gap, near[i].s1);
      offer(near[p], near[i].d2 + gap, near[i].s2);
    }
    for (let i = 1; i < nodes.length; i++) {
      const p = up[i];
      const gap = dist[nodes[i]] - dist[nodes[p]];
      offer(near[i], near[p].d1 + gap, near[p].s1);
      offer(near[i], near[p].d2 + gap, near[p].s2);
    }
    let total = 0;
    for (const v of poles) {
      total += near[where[v]].d2;
      listed[v] = false;
    }
    return total;
  });
}

const n = data[0], m = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const length = [0, 0, ...data.slice(n + 1, 2 * n)];
const lists = [];
let at = 2 * n;
for (let t = 0; t < m; t++) {
  const k = data[at];
  lists.push(data.slice(at + 1, at + 1 + k));
  at += 1 + k;
}
console.log(backupCable(n, parent, length, lists).join("\n"));

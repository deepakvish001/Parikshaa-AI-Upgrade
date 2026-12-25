const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is p_i for i = 2..n; groups holds the halls of each shift. Return [total, halls] per shift.
function meetingHalls(n, parent, groups) {
  const depth = new Int32Array(n + 1), head = new Int32Array(n + 1).fill(1), tin = new Int32Array(n + 1);
  const sz = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1);
  const nextFree = new Int32Array(n + 1).fill(1), below = new Int32Array(n + 1);
  for (let i = n; i >= 2; i--) {
    const p = parent[i];
    sz[p] += sz[i];
    if (!heavy[p] || sz[i] > sz[heavy[p]]) heavy[p] = i;
  }
  for (let i = 2; i <= n; i++) {
    const p = parent[i];
    depth[i] = depth[p] + 1;
    head[i] = heavy[p] === i ? head[p] : i;
    tin[i] = nextFree[p];
    nextFree[p] += sz[i];
    nextFree[i] = tin[i] + 1;
  }
  const lca = (a, b) => {
    while (head[a] !== head[b]) {
      if (depth[head[a]] < depth[head[b]]) b = parent[head[b]];
      else a = parent[head[a]];
    }
    return depth[a] < depth[b] ? a : b;
  };
  const byTin = (a, b) => tin[a] - tin[b];
  return groups.map((halls) => {
    const k = halls.length;
    const order = halls.slice().sort(byTin);
    for (const h of order) below[h] = 1;
    const set = new Set(order);
    for (let i = 0; i + 1 < k; i++) set.add(lca(order[i], order[i + 1]));
    const keep = Array.from(set).sort(byTin);
    let total = 0, same = 1;
    for (let i = keep.length - 1; i > 0; i--) {
      const v = keep[i];
      const up = lca(keep[i - 1], v);
      const s = below[v];
      below[up] += s;
      const length = depth[v] - depth[up];
      total += length * Math.min(s, k - s);
      if (2 * s === k) same += length;
    }
    for (const v of keep) below[v] = 0;
    return [total, same];
  });
}

const n = data[0], q = data[1];
const parent = [0, 0].concat(data.slice(2, n + 1));
let at = n + 1;
const groups = [];
for (let g = 0; g < q; g++) {
  const k = data[at];
  groups.push(data.slice(at + 1, at + 1 + k));
  at += 1 + k;
}
console.log(meetingHalls(n, parent, groups).map((a) => a.join(" ")).join("\n"));

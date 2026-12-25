const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// columns[i] = [p, s, w, g, h]; changes[j] = [i, p, s, w, g, h], i is 1-based.
function bestDeliveries(columns, changes) {
  const n = columns.length;
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Float64Array(2 * size * 16);
  const setLeaf = (node, p, s, w, g, h) => {
    const ring = [0, g, h, g + h];
    for (let a = 0; a < 4; a++) {
      const x = a & 1, y = a >> 1;
      let cost = x === 0 ? Math.max(p, 0) : Math.max(-p, 0);
      cost += y === 0 ? Math.max(s, 0) : Math.max(-s, 0);
      if (x !== y) cost += w;
      for (let b = 0; b < 4; b++) tree[node * 16 + a * 4 + b] = cost + ring[a ^ b];
    }
  };
  const join = (node) => {
    const L = node * 32, R = L + 16, out = node * 16;
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) {
        let best = tree[L + i * 4] + tree[R + j];
        for (let m = 1; m < 4; m++) {
          const t = tree[L + i * 4 + m] + tree[R + m * 4 + j];
          if (t < best) best = t;
        }
        tree[out + i * 4 + j] = best;
      }
  };
  for (let i = n; i < size; i++)
    for (let a = 0; a < 16; a++) tree[(size + i) * 16 + a] = a % 5 === 0 ? 0 : 1e15;
  columns.forEach((c, i) => setLeaf(size + i, ...c));
  for (let node = size - 1; node > 0; node--) join(node);
  return changes.map(([i, p, s, w, g, h]) => {
    let node = size + i - 1;
    setLeaf(node, p, s, w, g, h);
    for (node >>= 1; node > 0; node >>= 1) join(node);
    return Math.min(tree[16], tree[21], tree[26], tree[31]);
  });
}

const n = data[0], q = data[1];
const columns = [];
for (let i = 0; i < n; i++) columns.push(data.slice(2 + 5 * i, 7 + 5 * i));
const changes = [];
for (let j = 0; j < q; j++) changes.push(data.slice(2 + 5 * n + 6 * j, 8 + 5 * n + 6 * j));
console.log(bestDeliveries(columns, changes).join("\n"));

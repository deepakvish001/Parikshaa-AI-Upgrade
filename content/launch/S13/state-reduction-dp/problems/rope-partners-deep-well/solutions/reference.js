const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// depth[1..n]; changes holds the pairs [x, y]. Return the answers in order.
function ropeBills(n, depth, changes) {
  const order = Array.from({ length: n }, (_, i) => i + 1).sort((i, j) => depth[i] - depth[j]);
  const pair = new Int32Array(n + 1);
  const half = n / 2;
  let base = 0;
  order.forEach((who, i) => {
    pair[who] = Math.floor(i / 2);
    if (i % 2 === 1) base += depth[who];
  });
  let size = 1;
  while (size < half) size *= 2;
  // four numbers for a part v: at 4 * v + 2 * a + b, a: the gap before it is taken, b: its last gap is taken
  const tree = new Float64Array(8 * size);
  for (let t = 0; t < size; t++) {
    const gap = t + 1 < half ? depth[order[2 * t + 2]] - depth[order[2 * t + 1]] : Infinity;
    tree.set(t < half ? [0, gap, 0, gap] : [0, Infinity, Infinity, 0], 4 * (size + t));
  }
  const glue = (v) => {
    const l = 8 * v;
    const r = l + 4;
    for (let a = 0; a < 2; a++) {
      for (let b = 0; b < 2; b++) {
        tree[4 * v + 2 * a + b] = Math.min(tree[l + 2 * a] + tree[r + b], tree[l + 2 * a + 1] + tree[r + 2 + b]);
      }
    }
  };
  for (let v = size - 1; v >= 1; v--) glue(v);
  const broken = new Uint8Array(half);
  return changes.map(([x, y]) => {
    const t = pair[x];
    if (pair[y] === t) {
      broken[t] ^= 1;
      tree[4 * (size + t)] = broken[t] ? Infinity : 0;
      for (let v = (size + t) >> 1; v >= 1; v >>= 1) glue(v);
    }
    return tree[4] === Infinity ? -1 : base + tree[4];
  });
}

const [n, q] = data;
const depth = [0, ...data.slice(2, n + 2)];
const changes = [];
for (let j = 0; j < q; j++) changes.push([data[n + 2 + 2 * j], data[n + 3 + 2 * j]]);
console.log(ropeBills(n, depth, changes).join("\n"));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostBroken(total, gap, a, b) {
  let size = 1;
  while (size < total) size *= 2;
  const starts = Array.from({ length: total + 1 }, () => []);
  const ends = Array.from({ length: total + 1 }, () => []);
  const diff = new Int32Array(total + 1), cover = new Int32Array(total);
  const tree = new Int32Array(2 * size), lazy = new Int32Array(2 * size);
  a.forEach((lo, i) => {
    const left = lo + 1, right = total - b[i] - 1;
    if (left > right) return;
    starts[left].push(left);
    ends[right + 1].push(left);
    diff[left]++;
    diff[right + 1]--;
  });
  for (let x = 1; x < total; x++) {
    cover[x] = cover[x - 1] + diff[x];
    tree[size + x] = cover[x];
  }
  for (let v = size - 1; v > 0; v--) tree[v] = Math.max(tree[2 * v], tree[2 * v + 1]);
  const addFrom = (left, d) => {
    let v = size + left;
    tree[v] += d;
    while (v > 1) {
      if (!(v & 1)) {
        tree[v + 1] += d;
        lazy[v + 1] += d;
      }
      v >>= 1;
      tree[v] = Math.max(tree[2 * v], tree[2 * v + 1]) + lazy[v];
    }
  };
  let best = 0;
  for (let x = 1; x < total; x++) {
    for (const left of starts[x]) addFrom(left, -1);
    for (const left of ends[x]) addFrom(left, 1);
    if (x > gap) {
      let v = size + x - gap, other = tree[v];
      while (v > 1) {
        if (v & 1) other = Math.max(other, tree[v - 1]);
        v >>= 1;
        other += lazy[v];
      }
      best = Math.max(best, cover[x] + other);
    }
  }
  return best;
}

const [n, total, gap] = data;
const a = [], b = [];
for (let i = 0; i < n; i++) {
  a.push(data[3 + 2 * i]);
  b.push(data[4 + 2 * i]);
}
console.log(mostBroken(total, gap, a, b));

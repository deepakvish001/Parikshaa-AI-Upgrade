const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// day i changes the pair u[i], v[i] and brings c[i] sacks. Return the n totals.
function coalSacks(n, q, u, v, c) {
  const tree = Array.from({ length: 4 * q }, () => []);
  const cover = (node, low, high, from, to, edge) => {
    if (to <= low || high <= from) return;
    if (from <= low && high <= to) {
      tree[node].push(edge);
      return;
    }
    const mid = (low + high) >> 1;
    cover(2 * node, low, mid, from, to, edge);
    cover(2 * node + 1, mid, high, from, to, edge);
  };
  const since = new Map();
  for (let day = 0; day < q; day++) {
    const a = Math.min(u[day], v[day]), b = Math.max(u[day], v[day]);
    const key = a * 100000 + b;
    if (since.has(key)) {
      cover(1, 0, q, since.get(key), day, [a, b]);
      since.delete(key);
    } else since.set(key, day);
  }
  for (const [key, day] of since) cover(1, 0, q, day, q, [Math.floor(key / 100000), key % 100000]);
  const top = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1), tag = new Array(n + 1).fill(0), base = new Array(n + 1).fill(0);
  const joined = [];
  const root = (x) => {
    while (top[x] !== x) x = top[x];
    return x;
  };
  const walk = (node, low, high) => {
    const mark = joined.length;
    for (const [a, b] of tree[node]) {
      let x = root(a), y = root(b);
      if (x === y) continue;
      if (size[x] < size[y]) [x, y] = [y, x];
      top[y] = x;
      size[x] += size[y];
      base[y] = tag[x];
      joined.push(y);
    }
    if (high - low === 1) {
      tag[root(1)] += c[low];
    } else {
      const mid = (low + high) >> 1;
      walk(2 * node, low, mid);
      walk(2 * node + 1, mid, high);
    }
    while (joined.length > mark) {
      const child = joined.pop();
      const parent = top[child];
      tag[child] += tag[parent] - base[child];
      size[parent] -= size[child];
      top[child] = child;
    }
  };
  walk(1, 0, q);
  return tag.slice(1);
}

const n = data[0], q = data[1];
const u = [], v = [], c = [];
for (let i = 0; i < q; i++) {
  u.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  c.push(data[4 + 3 * i]);
}
console.log(coalSacks(n, q, u, v, c).join(" "));

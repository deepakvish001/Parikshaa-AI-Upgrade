const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [kind, a, b] with domes from 1. Return n totals.
function receivedTotals(n, events) {
  const q = events.length;
  let m = 1;
  while (m < q) m *= 2;
  const tree = Array.from({ length: 2 * m }, () => []);
  const cover = (lo, hi, e) => {
    for (lo += m, hi += m; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) tree[lo++].push(e);
      if (hi & 1) tree[--hi].push(e);
    }
  };
  const born = new Map();
  events.forEach(([kind, a, b], i) => {
    if (kind === 3) return;
    const key = Math.min(a, b) * 100000 + Math.max(a, b);
    if (kind === 1) born.set(key, [i, a, b]);
    else {
      cover(born.get(key)[0], i, [a, b]);
      born.delete(key);
    }
  });
  for (const [i, a, b] of born.values()) cover(i, q, [a, b]);
  const up = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
  const tag = new Array(n + 1).fill(0), seen = new Array(n + 1).fill(0);
  for (let i = 0; i <= n; i++) up[i] = i;
  const undo = [];
  const root = (x) => {
    while (up[x] !== x) x = up[x];
    return x;
  };
  const solve = (node, lo, hi) => {
    if (lo >= q) return;
    const mark = undo.length;
    for (const [a, b] of tree[node]) {
      let x = root(a), y = root(b);
      if (x === y) continue;
      if (size[x] < size[y]) [x, y] = [y, x];
      up[y] = x;
      size[x] += size[y];
      seen[y] = tag[x];
      undo.push(y);
    }
    if (hi - lo === 1) {
      const [kind, a, b] = events[lo];
      if (kind === 3) tag[root(a)] += b;
    } else {
      const mid = (lo + hi) >> 1;
      solve(2 * node, lo, mid);
      solve(2 * node + 1, mid, hi);
    }
    while (undo.length > mark) {
      const y = undo.pop();
      const x = up[y];
      tag[y] += tag[x] - seen[y];
      size[x] -= size[y];
      up[y] = y;
    }
  };
  solve(1, 0, m);
  return tag.slice(1);
}

const events = [];
for (let j = 0; j < data[1]; j++) events.push(data.slice(2 + 3 * j, 5 + 3 * j));
console.log(receivedTotals(data[0], events).join(" "));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function branchCost(a, p, d) {
  const n = a.length;
  const key = new Float64Array(n + 1);
  const lazy = new Float64Array(n + 1);
  const left = new Int32Array(n + 1);
  const right = new Int32Array(n + 1);
  const rank = new Int32Array(n + 1);
  const down = (x) => {
    if (lazy[x] === 0) return;
    for (const c of [left[x], right[x]]) {
      if (c) {
        key[c] += lazy[x];
        lazy[c] += lazy[x];
      }
    }
    lazy[x] = 0;
  };
  const meld = (x, y) => {
    if (!x) return y;
    if (!y) return x;
    if (key[x] < key[y]) [x, y] = [y, x];
    down(x);
    right[x] = meld(right[x], y);
    if (rank[left[x]] < rank[right[x]]) [left[x], right[x]] = [right[x], left[x]];
    rank[x] = rank[right[x]] + 1;
    return x;
  };
  const root = new Int32Array(n);
  let total = 0;
  for (let i = n - 1; i >= 0; i--) {
    const node = i + 1;
    key[node] = a[i];
    rank[node] = 1;
    if (root[i] && key[root[i]] > a[i]) {
      const top = root[i];
      total += key[top] - a[i];
      down(top);
      root[i] = meld(left[top], right[top]);
      key[top] = a[i];
      left[top] = 0;
      right[top] = 0;
      rank[top] = 1;
      root[i] = meld(root[i], top);
    }
    root[i] = meld(root[i], node);
    key[root[i]] += d[i];
    lazy[root[i]] += d[i];
    if (i) root[p[i] - 1] = meld(root[p[i] - 1], root[i]);
  }
  return total;
}

const n = data[0];
const a = data.slice(1, n + 1);
const p = [0];
const d = [0];
for (let i = n + 1; i < data.length; i += 2) {
  p.push(data[i]);
  d.push(data[i + 1]);
}
console.log(branchCost(a, p, d));

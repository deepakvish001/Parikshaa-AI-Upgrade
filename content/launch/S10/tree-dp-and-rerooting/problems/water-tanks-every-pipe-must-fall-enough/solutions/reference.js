const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and drop[i] are for tank i + 2; a[i] and w[i] for tank i + 1. Return the smallest cost.
function tankCost(n, a, w, parent, drop) {
  const deep = new Array(n + 1).fill(0);
  for (let i = 2; i <= n; i++) deep[i] = deep[parent[i - 2]] + drop[i - 2];
  const key = new Float64Array(n + 1);
  const size = new Int32Array(n + 1);
  const left = new Int32Array(n + 1);
  const right = new Int32Array(n + 1);
  const rank = new Int32Array(n + 1);
  const top = new Int32Array(n + 1);
  const join = (x, y) => {
    if (!x) return y;
    if (!y) return x;
    if (key[x] < key[y]) [x, y] = [y, x];
    right[x] = join(right[x], y);
    if (rank[left[x]] < rank[right[x]]) [left[x], right[x]] = [right[x], left[x]];
    rank[x] = rank[right[x]] + 1;
    return x;
  };
  let total = 0;
  for (let v = n; v >= 1; v--) {
    const height = a[v - 1] + deep[v];
    key[v] = height;
    size[v] = 2 * w[v - 1];
    rank[v] = 1;
    let heap = join(top[v], v);
    let need = w[v - 1];
    while (need) {
      const take = Math.min(need, size[heap]);
      total += take * (key[heap] - height);
      need -= take;
      size[heap] -= take;
      if (!size[heap]) heap = join(left[heap], right[heap]);
    }
    if (v > 1) {
      const p = parent[v - 2];
      top[p] = join(top[p], heap);
    }
  }
  return total;
}

const n = data[0];
console.log(String(tankCost(n, data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1), data.slice(2 * n + 1, 3 * n), data.slice(3 * n, 4 * n - 1))));

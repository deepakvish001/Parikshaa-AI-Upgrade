const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tubes[i] = [u, v, l, r]. Return the totals of rooms 1..n.
function deskMinutes(n, T, tubes) {
  const times = [...new Set([0, T, ...tubes.flatMap((t) => [t[2], t[3]])])].sort((a, b) => a - b);
  const at = new Map(times.map((t, i) => [t, i]));
  const leaves = times.length - 1;
  const tree = Array.from({ length: 4 * leaves }, () => []);
  const place = (node, low, high, first, last, tube) => {
    if (first <= low && high <= last) {
      tree[node].push(tube);
      return;
    }
    const mid = (low + high) >> 1;
    if (first <= mid) place(2 * node, low, mid, first, last, tube);
    if (last > mid) place(2 * node + 1, mid + 1, high, first, last, tube);
  };
  for (const [u, v, l, r] of tubes) place(1, 0, leaves - 1, at.get(l), at.get(r) - 1, [u, v]);
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const total = new Int32Array(n + 1);
  const base = new Int32Array(n + 1);
  const history = [];
  for (let i = 0; i <= n; i++) parent[i] = i;
  const walk = (node, low, high) => {
    const mark = history.length;
    for (let [u, v] of tree[node]) {
      while (parent[u] !== u) u = parent[u];
      while (parent[v] !== v) v = parent[v];
      if (u !== v) {
        if (size[u] < size[v]) [u, v] = [v, u];
        parent[v] = u;
        size[u] += size[v];
        base[v] = total[u];
        history.push(v);
      }
    }
    if (low < high) {
      const mid = (low + high) >> 1;
      walk(2 * node, low, mid);
      walk(2 * node + 1, mid + 1, high);
    } else {
      let desk = 1;
      while (parent[desk] !== desk) desk = parent[desk];
      total[desk] += times[low + 1] - times[low];
    }
    while (history.length > mark) {
      const child = history.pop();
      const root = parent[child];
      total[child] += total[root] - base[child];
      size[root] -= size[child];
      parent[child] = child;
    }
  };
  walk(1, 0, leaves - 1);
  return Array.from(total.subarray(1));
}

const [n, m, T] = data;
const tubes = [];
for (let i = 0; i < m; i++) tubes.push(data.slice(3 + 4 * i, 7 + 4 * i));
console.log(deskMinutes(n, T, tubes).join(" "));

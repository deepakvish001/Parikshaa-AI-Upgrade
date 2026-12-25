const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// r[i] is the reach of the scout at camp i (r[0] is unused). edges holds [u, v, w].
function countPairs(n, r, edges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of edges) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const gone = new Uint8Array(n + 1), size = new Int32Array(n + 1), up = new Int32Array(n + 1);
  const paired = (group) => {
    const k = group.length;
    group.sort((a, b) => b[0] - a[0]);
    const keys = Float64Array.from(group, (g) => g[1]).sort();
    const tree = new Int32Array(k + 1);
    let total = 0;
    for (const [reach, d] of group) {
      let lo = 0, hi = k;
      while (lo < hi) {
        const m = (lo + hi) >> 1;
        if (keys[m] <= reach - d) lo = m + 1;
        else hi = m;
      }
      for (let i = lo; i > 0; i -= i & -i) total += tree[i];
      lo = 0;
      hi = k;
      while (lo < hi) {
        const m = (lo + hi) >> 1;
        if (keys[m] < d) lo = m + 1;
        else hi = m;
      }
      for (let i = lo + 1; i <= k; i += i & -i) tree[i]++;
    }
    return total;
  };
  const roots = [1];
  let answer = 0;
  while (roots.length) {
    const root = roots.pop();
    const order = [root];
    up[root] = 0;
    for (let h = 0; h < order.length; h++) {
      const at = order[h];
      for (const [to] of near[at]) if (to !== up[at] && !gone[to]) { up[to] = at; order.push(to); }
    }
    for (const at of order) size[at] = 1;
    for (let i = order.length - 1; i > 0; i--) size[up[order[i]]] += size[order[i]];
    let middle = root;
    for (let i = order.length - 1; i >= 0; i--) if (size[order[i]] * 2 >= order.length) { middle = order[i]; break; }
    gone[middle] = 1;
    const all = [[r[middle], 0]];
    for (const [first, length] of near[middle]) {
      if (gone[first]) continue;
      const part = [];
      const stack = [[first, middle, length]];
      while (stack.length) {
        const [at, back, d] = stack.pop();
        part.push([r[at], d]);
        all.push([r[at], d]);
        for (const [to, w] of near[at]) if (to !== back && !gone[to]) stack.push([to, at, d + w]);
      }
      answer -= paired(part);
      roots.push(first);
    }
    answer += paired(all);
  }
  return answer;
}

const n = data[0];
const r = [0, ...data.slice(1, n + 1)];
const edges = [];
for (let k = n + 1; k + 2 < data.length; k += 3) edges.push([data[k], data[k + 1], data[k + 2]]);
console.log(countPairs(n, r, edges));

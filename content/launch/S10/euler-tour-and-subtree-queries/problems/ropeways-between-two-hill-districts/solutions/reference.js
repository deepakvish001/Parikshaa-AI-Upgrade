const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[v] for v = 2..n. Return one count for every query [x, y].
function districtRopeways(n, parent, ropeways, queries) {
  const children = [], points = [], events = [];
  for (let i = 0; i <= n; i++) {
    children.push([]);
    points.push([]);
    events.push([]);
  }
  for (let v = 2; v <= n; v++) children[parent[v]].push(v);
  const tin = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
  const order = [], st = [1];
  while (st.length) {
    const u = st.pop();
    order.push(u);
    tin[u] = order.length;
    for (const c of children[u]) st.push(c);
  }
  for (let i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
  for (const [a, b] of ropeways) {
    points[tin[a]].push(tin[b]);
    points[tin[b]].push(tin[a]);
  }
  queries.forEach(([x, y], j) => {
    const xl = tin[x], xr = tin[x] + size[x] - 1;
    const yl = tin[y], yr = tin[y] + size[y] - 1;
    let first = [[xl, xr]], second = [yl, yr];
    if (xl <= yl && yr <= xr) {
      first = [[xl, yl - 1], [yr + 1, xr]];
    } else if (yl <= xl && xr <= yr) {
      first = [[yl, xl - 1], [xr + 1, yr]];
      second = [xl, xr];
    }
    for (const [lo, hi] of first) {
      if (lo <= hi) {
        events[hi].push([j, 1, second]);
        events[lo - 1].push([j, -1, second]);
      }
    }
  });
  const tree = new Int32Array(n + 1);
  const below = (i) => {
    let total = 0;
    for (; i > 0; i &= i - 1) total += tree[i];
    return total;
  };
  const answer = new Array(queries.length).fill(0);
  for (let row = 0; row <= n; row++) {
    for (const other of points[row]) for (let i = other; i <= n; i += i & -i) tree[i]++;
    for (const [j, sign, [lo, hi]] of events[row]) answer[j] += sign * (below(hi) - below(lo - 1));
  }
  return answer;
}

const [n, m, q] = data;
const parent = [0, 0, ...data.slice(3, n + 2)];
const pairs = [];
for (let i = n + 2; i + 1 < data.length; i += 2) pairs.push([data[i], data[i + 1]]);
console.log(districtRopeways(n, parent, pairs.slice(0, m), pairs.slice(m, m + q)).join("\n"));

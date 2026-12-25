const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// airways[k] = [u, v], flights[k] = [s, t]. Return the count for waypoints 1..n, in order.
function heardFlights(n, airways, flights) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of airways) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1), depth = new Int32Array(n + 1), order = [1];
  for (let k = 0; k < order.length; k++) {
    const x = order[k];
    for (const y of near[x])
      if (y !== parent[x]) {
        parent[y] = x;
        depth[y] = depth[x] + 1;
        order.push(y);
      }
  }
  const sub = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1), top = new Int32Array(n + 1).fill(1);
  for (let k = n - 1; k > 0; k--) {
    const x = order[k], p = parent[x];
    sub[p] += sub[x];
    if (!heavy[p] || sub[x] > sub[heavy[p]]) heavy[p] = x;
  }
  for (let k = 1; k < n; k++) {
    const x = order[k], p = parent[x];
    top[x] = heavy[p] === x ? top[p] : x;
  }
  const points = new Int32Array(n + 1), lines = new Int32Array(n + 1);
  for (const [s, t] of flights) {
    let a = s, b = t;
    while (top[a] !== top[b]) {
      if (depth[top[a]] < depth[top[b]]) b = parent[top[b]];
      else a = parent[top[a]];
    }
    const meet = depth[a] < depth[b] ? a : b;
    points[s]++;
    points[t]++;
    points[meet]--;
    points[parent[meet]]--;
    lines[s]++;
    lines[t]++;
    lines[meet] -= 2;
  }
  for (let k = n - 1; k > 0; k--) {
    const x = order[k];
    points[parent[x]] += points[x];
    lines[parent[x]] += lines[x];
  }
  const heard = points.slice();
  for (let k = 1; k < n; k++) {
    const child = order[k], p = parent[child];
    heard[p] += points[child] - lines[child];
    heard[child] += points[p] - lines[child];
  }
  return Array.from(heard.slice(1));
}

const n = data[0];
const pairs = [];
for (let k = 2; k < data.length; k += 2) pairs.push([data[k], data[k + 1]]);
console.log(heardFlights(n, pairs.slice(0, n - 1), pairs.slice(n - 1)).join(" "));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cables holds [a, b, c], queries holds [u, v]. Return one answer a query.
function fewestChanges(n, cables, queries) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [a, b, c] of cables) {
    near[a].push([b, c]);
    near[b].push([a, c]);
  }
  const parent = new Int32Array(n + 1).fill(1);
  const depth = new Int32Array(n + 1);
  const count = Array.from({ length: n + 1 }, () => new Int32Array(41));
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const room = order[i];
    for (const [other, c] of near[room]) {
      if (other === parent[room]) continue;
      parent[other] = room;
      depth[other] = depth[room] + 1;
      count[other].set(count[room]);
      count[other][c]++;
      order.push(other);
    }
  }
  const table = [parent];
  for (let j = 1; (1 << j) <= n; j++) {
    const prev = table[j - 1];
    table.push(prev.map((x) => prev[x]));
  }
  const meet = (x, y) => {
    if (depth[x] < depth[y]) [x, y] = [y, x];
    const gap = depth[x] - depth[y];
    for (let j = 0; j < table.length; j++) {
      if ((gap >> j) & 1) x = table[j][x];
    }
    if (x === y) return x;
    for (let j = table.length - 1; j >= 0; j--) {
      if (table[j][x] !== table[j][y]) {
        x = table[j][x];
        y = table[j][y];
      }
    }
    return parent[x];
  };
  return queries.map(([u, v]) => {
    const top = meet(u, v);
    let best = 0;
    for (let c = 1; c <= 40; c++) {
      best = Math.max(best, count[u][c] + count[v][c] - 2 * count[top][c]);
    }
    return depth[u] + depth[v] - 2 * depth[top] - best;
  });
}

const n = data[0];
const q = data[1];
const cables = [];
for (let i = 0; i < n - 1; i++) cables.push(data.slice(2 + 3 * i, 5 + 3 * i));
const at = 3 * n - 1;
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[at + 2 * i], data[at + 2 * i + 1]]);
console.log(fewestChanges(n, cables, queries).join("\n"));

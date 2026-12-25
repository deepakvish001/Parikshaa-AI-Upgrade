const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function find(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

function merge(a, b) {
  if (a[0] !== b[0]) return a[0] > b[0] ? a : b;
  return [a[0], a[1] + b[1]];
}

// roads are [u, v, c] in input order; queries are [a, b]. Return [cost, count] for each query.
function routeWorst(n, roads, queries) {
  roads.sort((a, b) => a[2] - b[2]);
  const group = Array.from({ length: n + 1 }, (_, i) => i);
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, c] of roads) {
    const x = find(group, u);
    const y = find(group, v);
    if (x !== y) {
      group[x] = y;
      near[u].push([v, c]);
      near[v].push([u, c]);
    }
  }
  const depth = new Array(n + 1).fill(0);
  const up = [new Array(n + 1).fill(1)];
  const best = [Array.from({ length: n + 1 }, () => [0, 0])];
  const stack = [[1, 0]];
  while (stack.length > 0) {
    const [at, parent] = stack.pop();
    for (const [other, c] of near[at]) {
      if (other === parent) continue;
      depth[other] = depth[at] + 1;
      up[0][other] = at;
      best[0][other] = [c, 1];
      stack.push([other, at]);
    }
  }
  for (let k = 1; k < 15; k++) {
    const hop = up[k - 1];
    const value = best[k - 1];
    up.push(hop.map((h) => hop[h]));
    best.push(value.map((x, i) => merge(x, value[hop[i]])));
  }
  return queries.map(([a, b]) => {
    let result = [0, 0];
    if (depth[a] < depth[b]) [a, b] = [b, a];
    for (let k = 14; k >= 0; k--) {
      if (((depth[a] - depth[b]) >> k) & 1) {
        result = merge(result, best[k][a]);
        a = up[k][a];
      }
    }
    if (a !== b) {
      for (let k = 14; k >= 0; k--) {
        if (up[k][a] !== up[k][b]) {
          result = merge(result, merge(best[k][a], best[k][b]));
          a = up[k][a];
          b = up[k][b];
        }
      }
      result = merge(result, merge(best[0][a], best[0][b]));
    }
    return result;
  });
}

const [n, m, q] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 3 * i, 6 + 3 * i));
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(3 + 3 * m + 2 * i, 5 + 3 * m + 2 * i));
console.log(routeWorst(n, roads, queries).map((p) => p.join(" ")).join("\n"));

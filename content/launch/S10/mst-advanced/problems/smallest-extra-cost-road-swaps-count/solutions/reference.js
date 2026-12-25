const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// the first n - 1 roads are the plan. Return [rise, number of swaps].
function cheapestSwaps(n, m, u, v, w) {
  const merge = (p, q) => {
    if (p[0] < q[0]) [p, q] = [q, p];
    let [a, ca, b, cb] = p;
    if (a === q[0]) {
      ca += q[1];
      if (q[2] > b) [b, cb] = [q[2], q[3]];
      else if (q[2] === b) cb += q[3];
    } else {
      if (q[0] > b) [b, cb] = [q[0], q[1]];
      else if (q[0] === b) cb += q[1];
    }
    return [a, ca, b, cb];
  };
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    adj[u[i]].push([v[i], w[i]]);
    adj[v[i]].push([u[i], w[i]]);
  }
  const empty = [0, 0, 0, 0];
  const up = [new Array(n + 1).fill(1)], best = [new Array(n + 1).fill(empty)];
  const depth = new Array(n + 1).fill(0), order = [1];
  for (let h = 0; h < order.length; h++) {
    const x = order[h];
    for (const [y, price] of adj[x]) {
      if (y !== up[0][x]) {
        up[0][y] = x;
        depth[y] = depth[x] + 1;
        best[0][y] = [price, 1, 0, 0];
        order.push(y);
      }
    }
  }
  for (let k = 1; k < 14; k++) {
    const p = up[k - 1], val = best[k - 1];
    up.push(p.map((x) => p[x]));
    best.push(val.map((t, x) => merge(t, val[p[x]])));
  }
  let rise = -1, ways = 0;
  for (let i = n - 1; i < m; i++) {
    let a = u[i], b = v[i], path = empty;
    const price = w[i];
    if (depth[a] < depth[b]) [a, b] = [b, a];
    for (let k = 13; k >= 0; k--) {
      if (depth[a] - (1 << k) >= depth[b]) {
        path = merge(path, best[k][a]);
        a = up[k][a];
      }
    }
    if (a !== b) {
      for (let k = 13; k >= 0; k--) {
        if (up[k][a] !== up[k][b]) {
          path = merge(path, merge(best[k][a], best[k][b]));
          a = up[k][a];
          b = up[k][b];
        }
      }
      path = merge(path, merge(best[0][a], best[0][b]));
    }
    let [top, count] = path;
    if (top === price) [top, count] = [path[2], path[3]];
    if (count) {
      if (rise < 0 || price - top < rise) [rise, ways] = [price - top, count];
      else if (price - top === rise) ways += count;
    }
  }
  return [rise, ways];
}

const n = data[0], m = data[1];
const u = [], v = [], w = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(cheapestSwaps(n, m, u, v, w).join(" "));

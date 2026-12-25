const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Component id of every module, using only the first k links (no recursion).
function groups(n, k, u, v) {
  const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(k), order = new Int32Array(n + 1);
  const low = new Int32Array(n + 1), comp = new Int32Array(n + 1), edge = new Int32Array(n + 1);
  const path = [], stk = [];
  for (let i = 0; i < k; i++) {
    nxt[i] = head[u[i]];
    head[u[i]] = i;
  }
  let timer = 0, found = 0;
  for (let root = 1; root <= n; root++) {
    if (order[root]) continue;
    order[root] = low[root] = ++timer;
    edge[root] = head[root];
    path.push(root);
    stk.push(root);
    while (path.length) {
      const x = path[path.length - 1];
      if (edge[x] >= 0) {
        const y = v[edge[x]];
        edge[x] = nxt[edge[x]];
        if (!order[y]) {
          order[y] = low[y] = ++timer;
          edge[y] = head[y];
          path.push(y);
          stk.push(y);
        } else if (!comp[y] && order[y] < low[x]) {
          low[x] = order[y];
        }
        continue;
      }
      path.pop();
      if (path.length && low[x] < low[path[path.length - 1]]) low[path[path.length - 1]] = low[x];
      if (low[x] === order[x]) {
        found++;
        let y;
        do {
          y = stk.pop();
          comp[y] = found;
        } while (y !== x);
      }
    }
  }
  return comp;
}

// Commit i (0-based here) adds u[i] -> v[i] of type t[i]. Return the 1-based commit, or 0.
function firstBreak(n, m, u, v, t) {
  let low = 1, high = m + 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    const comp = groups(n, mid, u, v);
    let bad = false;
    for (let i = 0; i < mid; i++) if (t[i] && comp[u[i]] === comp[v[i]]) bad = true;
    if (bad) high = mid;
    else low = mid + 1;
  }
  return low <= m ? low : 0;
}

const n = data[0], m = data[1];
const u = [], v = [], t = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  t.push(data[4 + 3 * i]);
}
console.log(firstBreak(n, m, u, v, t));

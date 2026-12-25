const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tubes[i] is fitted on day i+1. Return the answer for every start day.
function firstDays(n, P, tubes) {
  const m = tubes.length;
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  for (let i = 0; i <= n; i++) parent[i] = i;
  const history = [];
  const out = new Array(m).fill(-1);
  let pairs = 0;
  const join = (i) => {
    let u = tubes[i - 1][0];
    let v = tubes[i - 1][1];
    while (parent[u] !== u) u = parent[u];
    while (parent[v] !== v) v = parent[v];
    if (u === v) return;
    if (size[u] < size[v]) [u, v] = [v, u];
    pairs += size[u] * size[v];
    parent[v] = u;
    size[u] += size[v];
    history.push(v);
  };
  const undo = (mark) => {
    while (history.length > mark) {
      const child = history.pop();
      const root = parent[child];
      size[root] -= size[child];
      pairs -= size[root] * size[child];
      parent[child] = child;
    }
  };
  const solve = (low, high, first, last) => {
    if (low > high) return;
    const mid = (low + high) >> 1;
    const base = history.length;
    for (let i = mid; i <= Math.min(high, first - 1); i++) join(i);
    const mark = history.length;
    let found = m + 1;
    for (let day = Math.max(first, mid); day <= Math.min(last, m); day++) {
      join(day);
      if (pairs >= P) {
        found = day;
        break;
      }
    }
    out[mid - 1] = found <= m ? found : -1;
    undo(mark);
    solve(low, mid - 1, first, found);
    undo(base);
    for (let i = Math.max(first, high + 1); i < found; i++) join(i);
    solve(mid + 1, high, found, last);
    undo(base);
  };
  solve(1, m, 1, m + 1);
  return out;
}

const [n, m, P] = data;
const tubes = [];
for (let i = 0; i < m; i++) tubes.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(firstDays(n, P, tubes).join(" "));

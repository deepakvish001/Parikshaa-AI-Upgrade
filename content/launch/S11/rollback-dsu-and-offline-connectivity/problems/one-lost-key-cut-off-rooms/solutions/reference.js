const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// doors[i] = [u, v, c]; stairs holds the rooms with a stairway. Return k numbers.
function strandedRooms(n, k, doors, stairs) {
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const safe = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) parent[i] = i;
  for (const room of stairs) safe[room] = 1;
  let good = stairs.length;
  const history = [];
  const byKey = Array.from({ length: k + 1 }, () => []);
  const join = (u, v) => {
    while (parent[u] !== u) u = parent[u];
    while (parent[v] !== v) v = parent[v];
    if (u === v) return;
    if (size[u] < size[v]) [u, v] = [v, u];
    history.push([v, safe[u], good]);
    if (safe[u] !== safe[v]) {
      good += safe[u] ? size[v] : size[u];
      safe[u] = 1;
    }
    parent[v] = u;
    size[u] += size[v];
  };
  const undo = (mark) => {
    while (history.length > mark) {
      const [child, was, before] = history.pop();
      const root = parent[child];
      size[root] -= size[child];
      safe[root] = was;
      parent[child] = child;
      good = before;
    }
  };
  const addKeys = (first, last) => {
    for (let c = first; c <= last; c++) for (const [u, v] of byKey[c]) join(u, v);
  };
  const out = new Array(k);
  const solve = (low, high) => {
    if (low === high) {
      out[low - 1] = n - good;
      return;
    }
    const mid = (low + high) >> 1;
    const mark = history.length;
    addKeys(mid + 1, high);
    solve(low, mid);
    undo(mark);
    addKeys(low, mid);
    solve(mid + 1, high);
    undo(mark);
  };
  for (const [u, v, c] of doors) byKey[c].push([u, v]);
  addKeys(0, 0);
  solve(1, k);
  return out;
}

const [n, m, k, e] = data;
const stairs = data.slice(4, 4 + e);
const doors = [];
for (let i = 0; i < m; i++) doors.push(data.slice(4 + e + 3 * i, 7 + e + 3 * i));
console.log(strandedRooms(n, k, doors, stairs).join(" "));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// paths holds pairs [u, v]. Return the stopping camp for start 1, 2, ..., n.
function stopCamps(n, paths) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of paths) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Int32Array(n + 1), below = new Int32Array(n + 1).fill(1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    for (const y of adj[x])
      if (y !== parent[x]) {
        parent[y] = x;
        order.push(y);
      }
  }
  for (let i = n - 1; i > 0; i--) below[parent[order[i]]] += below[order[i]];
  const first = new Int32Array(n + 1), second = new Int32Array(n + 1);
  for (let x = 1; x <= n; x++) {
    let a = 0, b = 0, aSize = 0, bSize = 0;
    for (const y of adj[x]) {
      const s = parent[y] === x ? below[y] : n - below[x];
      if (s > aSize || (s === aSize && y < a)) {
        b = a;
        bSize = aSize;
        a = y;
        aSize = s;
      } else if (s > bSize || (s === bSize && y < b)) {
        b = y;
        bSize = s;
      }
    }
    first[x] = a;
    second[x] = b;
  }
  const known = new Int32Array(2 * n + 2), answer = [];
  for (let start = 1; start <= n; start++) {
    let state = 2 * start;
    const trail = [];
    while (!known[state]) {
      const x = state >> 1;
      const y = state & 1 ? second[x] : first[x];
      trail.push(state);
      if (!y) {
        known[state] = x;
        break;
      }
      state = 2 * y + (first[y] === x ? 1 : 0);
    }
    for (const s of trail) known[s] = known[state];
    answer.push(known[2 * start]);
  }
  return answer;
}

const n = data[0];
const paths = [];
for (let i = 0; i < n - 1; i++) paths.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(stopCamps(n, paths).join(" "));

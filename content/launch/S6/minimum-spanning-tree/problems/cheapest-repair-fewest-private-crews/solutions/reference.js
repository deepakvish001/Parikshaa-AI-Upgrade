const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function find(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// Each road is [u, v, c, t]. Return [total, private], or null if impossible.
function bestPlan(n, roads) {
  roads.sort((a, b) => a[2] - b[2] || a[3] - b[3]);
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  let total = 0;
  let priv = 0;
  let groups = n;
  for (const [u, v, c, t] of roads) {
    const a = find(parent, u);
    const b = find(parent, v);
    if (a !== b) {
      parent[a] = b;
      total += c;
      priv += t;
      groups--;
    }
  }
  return groups === 1 ? [total, priv] : null;
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 4 * i, 6 + 4 * i));
const answer = bestPlan(n, roads);
console.log(answer === null ? "-1" : answer.join(" "));

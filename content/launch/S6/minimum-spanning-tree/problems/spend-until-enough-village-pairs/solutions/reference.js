const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function find(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// Each road is [u, v, c] in input order. Return [roads repaired, money], or null.
function repairUntil(n, P, roads) {
  roads.sort((a, b) => a[2] - b[2]);
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  let pairs = 0;
  let done = 0;
  let spent = 0;
  for (const [u, v, c] of roads) {
    const a = find(parent, u);
    const b = find(parent, v);
    if (a === b) continue;
    pairs += size[a] * size[b];
    parent[a] = b;
    size[b] += size[a];
    done++;
    spent += c;
    if (pairs >= P) return [done, spent];
  }
  return null;
}

const [n, m, P] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 3 * i, 6 + 3 * i));
const answer = repairUntil(n, P, roads);
console.log(answer === null ? "-1" : answer.join(" "));

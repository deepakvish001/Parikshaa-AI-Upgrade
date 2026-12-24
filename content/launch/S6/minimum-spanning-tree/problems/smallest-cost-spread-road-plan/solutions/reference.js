const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
function find(parent, x) {
  while (parent[x] !== x) x = parent[x] = parent[parent[x]];
  return x;
}

// Each road is [u, v, c]. Return [spread, total], or null if impossible.
function evenPlan(n, roads) {
  if (n === 1) return [0, 0];
  roads.sort((a, b) => a[2] - b[2]);
  let best = null;
  const parent = new Int32Array(n + 1);
  for (let start = 0; start < roads.length; start++) {
    const low = roads[start][2];
    if (start > 0 && roads[start - 1][2] === low) continue;
    for (let i = 0; i <= n; i++) parent[i] = i;
    let left = n - 1;
    let total = 0;
    for (let k = start; k < roads.length; k++) {
      const [u, v, c] = roads[k];
      if (best !== null && c - low > best[0]) break;
      const a = find(parent, u);
      const b = find(parent, v);
      if (a === b) continue;
      parent[a] = b;
      total += c;
      if (--left === 0) {
        const spread = c - low;
        if (best === null || spread < best[0] || (spread === best[0] && total < best[1])) best = [spread, total];
        break;
      }
    }
  }
  return best;
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(2 + 3 * i, 5 + 3 * i));
const answer = evenPlan(n, roads);
console.log(answer === null ? "-1" : answer.join(" "));

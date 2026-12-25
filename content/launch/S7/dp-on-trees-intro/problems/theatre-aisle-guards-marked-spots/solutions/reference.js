const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] for i = 2..n; cost[i], need[i] for i = 1..n.
function guardCost(n, parent, cost, need) {
  const far = 1e15;
  const here = cost.slice();
  const below = new Array(n + 1).fill(far);
  const none = new Array(n + 1).fill(0);
  for (let v = n; v >= 2; v--) {
    const p = parent[v];
    const relies = need[v] ? far : none[v];
    here[p] += Math.min(here[v], below[v], none[v]);
    below[p] = Math.min(below[p] + Math.min(here[v], below[v], relies), none[p] + here[v]);
    none[p] = Math.min(far, none[p] + Math.min(below[v], relies));
  }
  const best = Math.min(here[1], below[1]);
  return need[1] ? best : Math.min(best, none[1]);
}

const n = data[0];
const cost = [0, ...data.slice(1, 1 + n)];
const need = [0, ...data.slice(1 + n, 1 + 2 * n)];
const parent = [0, 0, ...data.slice(1 + 2 * n)];
console.log(guardCost(n, parent, cost, need));

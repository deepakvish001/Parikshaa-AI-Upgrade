const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], toll[i] are for spots 2..n. Return the smallest budget. Values stay below 2^53.
function smallestBudget(n, k, parent, toll) {
  const total = new Array(n + 1).fill(0);
  const biggest = new Array(n + 1).fill(0);
  const cost = new Float64Array(n + 1);
  for (let i = 2; i <= n; i++) {
    const p = parent[i];
    total[i] = total[p] + toll[i];
    biggest[i] = Math.max(biggest[p], toll[i]);
    cost[i] = total[i] - biggest[i];
  }
  return cost.slice(1).sort()[k - 1];
}

const n = data[0];
const k = data[1];
const parent = [0, 0];
const toll = [0, 0];
for (let i = 2; i <= n; i++) {
  parent.push(data[2 * i - 2]);
  toll.push(data[2 * i - 1]);
}
console.log(smallestBudget(n, k, parent, toll));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestStands(n, cost, parent) {
  const big = 1e15;
  const underStand = new Array(n + 1).fill(0);
  const openSum = new Array(n + 1).fill(0);
  const extra = new Array(n + 1).fill(big);
  const underNear = new Array(n + 1).fill(0);
  const underFar = new Array(n + 1).fill(0);
  let answer = 0;
  for (let v = n; v >= 1; v--) {
    const has = cost[v] + underStand[v];
    const byChild = Math.min(big, openSum[v] + extra[v]);
    const byParent = underNear[v];
    const far = Math.min(big, underFar[v]);
    answer = Math.min(has, byChild, far);
    if (v === 1) break;
    const p = parent[v];
    underStand[p] += Math.min(has, byChild, byParent);
    openSum[p] += answer;
    extra[p] = Math.min(extra[p], has - answer);
    underNear[p] += Math.min(byChild, far);
    underFar[p] = Math.min(big, underFar[p] + byChild);
  }
  return answer;
}

const n = data[0];
const cost = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(String(cheapestStands(n, cost, parent)));

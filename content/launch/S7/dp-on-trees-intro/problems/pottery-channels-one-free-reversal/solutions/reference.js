const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], up[i], cost[i] for i = 2..n. Return [shed, amount].
function clayShed(n, parent, up, cost) {
  const sub = new Array(n + 1).fill(0);
  const one = new Array(n + 1).fill(0);
  const two = new Array(n + 1).fill(0);
  const side = new Array(n + 1).fill(0);
  const path = new Array(n + 1).fill(0);
  const total = new Array(n + 1).fill(0);
  for (let v = n; v >= 2; v--) {
    const p = parent[v];
    const branch = Math.max(sub[v], up[v] ? cost[v] : 0);
    if (branch > one[p]) {
      two[p] = one[p];
      one[p] = branch;
    } else if (branch > two[p]) {
      two[p] = branch;
    }
    sub[p] = one[p];
    total[1] += up[v] ? cost[v] : 0;
  }
  let best = 1;
  let pay = total[1] - sub[1];
  for (let v = 2; v <= n; v++) {
    const p = parent[v];
    total[v] = total[p] + (up[v] ? -cost[v] : cost[v]);
    const branch = Math.max(sub[v], up[v] ? cost[v] : 0);
    side[v] = Math.max(side[p], branch === one[p] ? two[p] : one[p]);
    path[v] = Math.max(path[p], up[v] ? 0 : cost[v]);
    const now = total[v] - Math.max(side[v], path[v], sub[v]);
    if (now < pay) {
      pay = now;
      best = v;
    }
  }
  return [best, pay];
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const up = [0, 0, ...data.slice(n, 2 * n - 1)];
const cost = [0, 0, ...data.slice(2 * n - 1)];
console.log(clayShed(n, parent, up, cost).join(" "));

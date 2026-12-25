const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Junctions are 1..n; index 0 of every array is unused, parent[1] and len[1] are 0.
function leastTotal(n, weight, check, parent, len) {
  const kids = Array.from({ length: n + 1 }, () => []);
  const mass = new Array(n + 1).fill(0), spent = new Array(n + 1).fill(0), cost = new Array(n + 1).fill(0);
  for (let v = n; v >= 1; v--) {
    let now = check[v], total = weight[v] * check[v], heavy = weight[v];
    kids[v].sort((x, y) => (spent[x] + 2 * len[x]) * mass[y] - (spent[y] + 2 * len[y]) * mass[x]);
    for (const c of kids[v]) {
      total += mass[c] * (now + len[c]) + cost[c];
      now += 2 * len[c] + spent[c];
      heavy += mass[c];
    }
    mass[v] = heavy;
    spent[v] = now;
    cost[v] = total;
    if (v > 1) kids[parent[v]].push(v);
  }
  return cost[1];
}

const n = data[0];
const weight = [0, ...data.slice(1, n + 1)];
const check = [0, ...data.slice(n + 1, 2 * n + 1)];
const parent = [0, 0, ...data.slice(2 * n + 1, 3 * n)];
const len = [0, 0, ...data.slice(3 * n, 4 * n - 1)];
console.log(String(leastTotal(n, weight, check, parent, len)));

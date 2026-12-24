const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays are 1-indexed; parent[i] and length[i] are set for i >= 2. Return [branch, cost].
function bestBranch(crates, parent, length) {
  const n = crates.length - 1;
  const far = new Array(n + 1).fill(0), cost = new Array(n + 1).fill(0), sub = crates.slice();
  for (let v = 2; v <= n; v++) {
    far[v] = far[parent[v]] + length[v];
    cost[1] += crates[v] * far[v];
  }
  for (let v = n; v >= 2; v--) sub[parent[v]] += sub[v];
  let best = 1;
  for (let v = 2; v <= n; v++) {
    cost[v] = cost[parent[v]] + length[v] * (sub[1] - 2 * sub[v]);
    if (cost[v] < cost[best]) best = v;
  }
  return [best, cost[best]];
}

const n = data[0];
const crates = [0, ...data.slice(1, n + 1)];
const parent = [0, 0], length = [0, 0];
for (let i = n + 1; i + 1 < data.length; i += 2) {
  parent.push(data[i]);
  length.push(data[i + 1]);
}
console.log(bestBranch(crates, parent, length).join(" "));

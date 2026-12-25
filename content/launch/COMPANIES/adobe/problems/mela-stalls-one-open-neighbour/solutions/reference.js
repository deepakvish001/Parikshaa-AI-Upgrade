const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes[i] is [u, v, cost]. Return the largest profit.
function bestProfit(n, worth, lanes) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, cost] of lanes) {
    near[u].push([v, cost]);
    near[v].push([u, cost]);
  }
  const up = new Array(n + 1).fill(0);
  const pay = new Array(n + 1).fill(0);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const node = order[i];
    for (const [other, cost] of near[node]) {
      if (other === up[node]) continue;
      up[other] = node;
      pay[other] = cost;
      order.push(other);
    }
  }
  const closed = new Array(n + 1).fill(0);
  const alone = [0, ...worth];
  const gain = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 1; i--) {
    const child = order[i];
    const node = up[child];
    closed[node] += Math.max(closed[child], alone[child] + gain[child]);
    gain[node] = Math.max(gain[node], alone[child] - pay[child] - closed[child]);
    alone[node] += closed[child];
  }
  return Math.max(closed[1], alone[1] + gain[1]);
}

const n = data[0];
const worth = data.slice(1, n + 1);
const lanes = [];
for (let i = n + 1; i < data.length; i += 3) lanes.push([data[i], data[i + 1], data[i + 2]]);
console.log(String(bestProfit(n, worth, lanes)));

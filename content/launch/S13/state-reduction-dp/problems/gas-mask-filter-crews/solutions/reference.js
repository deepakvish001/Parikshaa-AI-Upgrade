const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// gas is indexed 1..n. Return the smallest total cost.
function cheapestClearing(n, k, setup, price, gas) {
  const cost = new Float64Array(n + 1);
  const seen = new Int32Array(k);
  let recent = Array.from({ length: k }, (_, g) => g);
  const wait = Array.from({ length: k + 1 }, () => new Int32Array(n));
  const head = new Int32Array(k + 1);
  const tail = new Int32Array(k + 1);
  for (let i = 1; i <= n; i++) {
    const now = gas[i];
    const order = [];
    for (const g of recent) {
      if ((now >> g) & 1) {
        order.push(g);
        seen[g] = i;
      }
    }
    for (const g of recent) if (!((now >> g) & 1)) order.push(g);
    recent = order;
    let best = Infinity;
    for (let f = 0; f <= k; f++) {
      const rate = price[f];
      const q = wait[f];
      const key = cost[i - 1] - rate * (i - 1);
      while (tail[f] > head[f] && cost[q[tail[f] - 1]] - rate * q[tail[f] - 1] >= key) tail[f]--;
      q[tail[f]++] = i - 1;
      const left = f < k ? seen[recent[f]] : 0;
      while (head[f] < tail[f] && q[head[f]] < left) head[f]++;
      if (head[f] == tail[f]) continue;
      const j = q[head[f]];
      best = Math.min(best, cost[j] + rate * (i - j));
    }
    cost[i] = best + setup;
  }
  return cost[n];
}

const [n, k, setup] = data;
const price = data.slice(3, k + 4);
const gas = [0, ...data.slice(k + 4)];
console.log(String(cheapestClearing(n, k, setup, price, gas)));

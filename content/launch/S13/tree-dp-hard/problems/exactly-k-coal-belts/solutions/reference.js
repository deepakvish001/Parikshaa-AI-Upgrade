const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] and tonnes[i] for i = 2..n, sockets[i] for i = 1..n. Return the most tonnes or -1.
function mostCoal(n, k, up, sockets, tonnes) {
  const start = new Int32Array(n + 2);
  const filled = new Int32Array(n + 2);
  for (let v = 2; v <= n; v++) start[up[v] + 1]++;
  for (let v = 1; v <= n + 1; v++) start[v] += start[v - 1];
  const gains = new Float64Array(n + 1);
  // The best total when every belt is worth worth[i] - price, with any number of belts.
  const solve = (worth, price) => {
    filled.fill(0);
    let total = 0;
    for (let v = n; v >= 1; v--) {
      const room = sockets[v];
      const many = filled[v];
      if (room === 0) continue;
      const from = start[v];
      if (many > 1 && many >= room) gains.subarray(from, from + many).sort();
      let held = 0;
      let whole = 0;
      for (let j = 0; j < many && j < room; j++) {
        const gain = gains[from + many - 1 - j];
        whole += gain;
        if (j < room - 1) held += gain;
      }
      total += whole;
      if (v > 1) {
        const gain = worth[v] - price + held - whole;
        const p = up[v];
        if (gain > 0) gains[start[p] + filled[p]++] = gain;
      }
    }
    return total;
  };
  if (solve(new Array(n + 1).fill(1), 0) < k) return -1; // the largest number of belts
  let low = -1;
  let high = 1;
  for (let v = 2; v <= n; v++) {
    low -= tonnes[v];
    high = Math.max(high, tonnes[v] + 1);
  }
  // For every price, solve(price) + price * k is at least the answer, and the best price reaches it.
  const bound = (price) => solve(tonnes, price) + price * k;
  while (low < high) {
    const price = Math.floor((low + high) / 2);
    if (bound(price) <= bound(price + 1)) high = price;
    else low = price + 1;
  }
  return bound(low);
}

const [n, k] = data;
const sockets = [0, ...data.slice(2, n + 2)];
const up = [0, 0, ...data.slice(n + 2, 2 * n + 1)];
const tonnes = [0, 0, ...data.slice(2 * n + 1)];
console.log(String(mostCoal(n, k, up, sockets, tonnes)));

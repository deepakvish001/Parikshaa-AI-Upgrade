const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] for i = 2..n; jetty[i] for i = 1..n.
function longestRide(n, parent, length, jetty) {
  const down = jetty.map((j) => (j === 1 ? 0 : -1));
  let best = 0;
  for (let v = n; v >= 2; v--) {
    const p = parent[v];
    const reach = down[v] >= 0 ? down[v] + length[v] : -1;
    if (reach >= 0 && down[p] >= 0) best = Math.max(best, reach + down[p]);
    down[p] = Math.max(down[p], reach);
  }
  return best;
}

const n = data[0];
const jetty = [0, ...data.slice(1, 1 + n)];
const parent = [0, 0, ...data.slice(1 + n, n + n)];
const length = [0, 0, ...data.slice(n + n)];
console.log(longestRide(n, parent, length, jetty));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x and y are the tank coordinates in slope order. Return the least pipe.
function leastPipe(n, x, y) {
  const cost = new Float64Array(n * n);
  const cut = new Int32Array(n * n);
  for (let i = 0; i < n; i++) cut[i * n + i] = i;
  for (let i = n - 2; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) {
      const low = cut[i * n + j - 1];
      const high = Math.min(cut[(i + 1) * n + j], j - 1);
      let best = Infinity, where = low;
      for (let k = low; k <= high; k++) {
        const total = cost[i * n + k] + cost[(k + 1) * n + j] + (x[k + 1] - x[i]) + (y[k] - y[j]);
        if (total < best) {
          best = total;
          where = k;
        }
      }
      cost[i * n + j] = best;
      cut[i * n + j] = where;
    }
  }
  return cost[n - 1] + x[0] + y[n - 1];
}

const n = data[0];
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(String(leastPipe(n, x, y)));

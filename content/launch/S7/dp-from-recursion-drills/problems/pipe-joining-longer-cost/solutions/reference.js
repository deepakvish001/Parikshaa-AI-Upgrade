const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastLabour(n, len) {
  const total = [0];
  for (const x of len) total.push(total[total.length - 1] + x);
  const cost = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let size = 2; size <= n; size++) {
    for (let i = 0; i + size <= n; i++) {
      const j = i + size - 1;
      let best = Infinity;
      for (let k = i; k < j; k++) {
        const longer = Math.max(total[k + 1] - total[i], total[j + 1] - total[k + 1]);
        best = Math.min(best, cost[i][k] + cost[k + 1][j] + longer);
      }
      cost[i][j] = best;
    }
  }
  return cost[0][n - 1];
}

console.log(leastLabour(data[0], data.slice(1)));

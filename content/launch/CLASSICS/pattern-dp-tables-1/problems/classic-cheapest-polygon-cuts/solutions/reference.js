const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestBill(w) {
  const n = w.length;
  const table = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let gap = 2; gap < n; gap++) {
    for (let i = 0; i + gap < n; i++) {
      const j = i + gap;
      const side = w[i] * w[j];
      let best = Infinity;
      for (let k = i + 1; k < j; k++) {
        const total = table[i][k] + table[k][j] + side * w[k];
        if (total < best) best = total;
      }
      table[i][j] = best;
    }
  }
  return table[0][n - 1];
}

console.log(String(smallestBill(data.slice(1))));

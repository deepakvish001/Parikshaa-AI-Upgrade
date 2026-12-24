const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestRoute(fee, k) {
  const m = fee[0].length;
  const inf = 2000000000;
  const table = [];
  for (let c = 0; c < m; c++) table.push(new Array(k).fill(inf));
  for (let r = 0; r < fee.length; r++) {
    for (let c = 0; c < m; c++) {
      const here = new Array(k).fill(inf);
      if (r === 0 && c === 0) here[fee[0][0] % k] = fee[0][0];
      for (let left = 0; left < k; left++) {
        let best = table[c][left];
        if (c > 0) best = Math.min(best, table[c - 1][left]);
        if (best < inf) {
          const bill = best + fee[r][c];
          here[bill % k] = Math.min(here[bill % k], bill);
        }
      }
      table[c] = here;
    }
  }
  for (let waste = 0; waste < k; waste++) {
    const bill = table[m - 1][(k - waste) % k];
    if (bill < inf) return [waste, bill];
  }
  return [0, 0];
}

const [n, m, k] = data;
const fee = [];
for (let i = 0; i < n; i++) fee.push(data.slice(3 + i * m, 3 + (i + 1) * m));
console.log(bestRoute(fee, k).join(" "));

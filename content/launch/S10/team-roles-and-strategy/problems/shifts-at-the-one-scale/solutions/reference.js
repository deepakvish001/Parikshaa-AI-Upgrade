const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[p][i]: minutes of member p for lot i+1. Return the smallest total, or -1.
function cheapestShifts(t, k, h) {
  const n = t[0].length;
  const big = 1e15;
  if (k > n) return -1;
  const total = t.map((row) => {
    const sums = [0];
    for (const x of row) sums.push(sums[sums.length - 1] + x);
    return sums;
  });
  const end = [0, 1, 2].map(() => new Array(n + 1).fill(big));
  for (let i = k; i <= n; i++) {
    const j = i - k;
    for (let p = 0; p < 3; p++) {
      let fresh = total[p][i] - total[p][j];
      if (j > 0) fresh += h + Math.min(end[(p + 1) % 3][j], end[(p + 2) % 3][j]);
      end[p][i] = Math.min(end[p][i - 1] + t[p][i - 1], fresh);
    }
  }
  const best = Math.min(end[0][n], end[1][n], end[2][n]);
  return best < big ? best : -1;
}

const [n, k, h] = data;
const t = [0, 1, 2].map((p) => data.slice(3 + p * n, 3 + (p + 1) * n));
console.log(String(cheapestShifts(t, k, h)));

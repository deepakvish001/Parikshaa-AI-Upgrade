const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function mostRupees(s, pairs) {
  const n = s.length;
  const full = [];
  for (let i = 0; i <= n; i++) {
    full.push(new Array(n + 1).fill(-1));
    full[i][i] = 0;
  }
  for (let length = 2; length <= n; length += 2) {
    for (let i = 0; i + length <= n; i++) {
      const j = i + length;
      const value = pairs.get(s[i] + s[j - 1]);
      let top = -1;
      if (value !== undefined && full[i + 1][j - 1] >= 0) top = full[i + 1][j - 1] + value;
      for (let k = i + 2; k < j; k += 2) {
        if (full[i][k] >= 0 && full[k][j] >= 0 && full[i][k] + full[k][j] > top) top = full[i][k] + full[k][j];
      }
      full[i][j] = top;
    }
  }
  const best = new Array(n + 1).fill(0);
  for (let j = 1; j <= n; j++) {
    best[j] = best[j - 1];
    for (let i = j - 2; i >= 0; i -= 2) {
      if (full[i][j] >= 0) best[j] = Math.max(best[j], best[i] + full[i][j]);
    }
  }
  return best[n];
}

const pairs = new Map();
for (let i = 0; i < Number(data[1]); i++) pairs.set(data[2 + 2 * i], Number(data[3 + 2 * i]));
console.log(String(mostRupees(data[0], pairs)));

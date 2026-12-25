const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function bestRibbons(t, v, k) {
  const n = t.length;
  const best = Array.from({ length: n + 1 }, () => Array.from({ length: n + 1 }, () => [0]));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i + 1; j <= n; j++) {
      const top = Math.min(k, (j - i) >> 1);
      const row = new Array(top + 1).fill(-1);
      best[i + 1][j].forEach((value, c) => (row[c] = value));
      for (let m = i + 1; m < j; m++) {
        if (t[i] === t[m]) continue;
        const inside = best[i + 1][m];
        const outside = best[m + 1][j];
        for (let a = 0; a < inside.length; a++)
          for (let b = 0; b < outside.length && a + b + 1 <= top; b++)
            if (inside[a] >= 0 && outside[b] >= 0) row[a + b + 1] = Math.max(row[a + b + 1], v[i] * v[m] + inside[a] + outside[b]);
      }
      best[i][j] = row;
    }
  }
  return k < best[0][n].length ? best[0][n][k] : -1;
}

console.log(bestRibbons(data[2], data.slice(3).map(Number), Number(data[1])));

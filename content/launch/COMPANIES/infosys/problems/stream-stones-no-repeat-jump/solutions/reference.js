const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[0..n-1] are the stone times. Return the smallest total, or -1.
function cheapestCrossing(n, t) {
  const best = [[0, Infinity, Infinity, Infinity]];
  let low = 0;
  for (let p = 1; p <= n + 1; p++) {
    const row = [Infinity, Infinity, Infinity, Infinity];
    const c = p <= n ? t[p - 1] : 0;
    if (c >= 0)
      for (let j = 1; j <= Math.min(3, p); j++)
        for (let k = 0; k < 4; k++) if (k !== j) row[j] = Math.min(row[j], best[p - j][k] + c);
    best.push(row);
    low = Math.min(...row);
  }
  return low === Infinity ? -1 : low;
}

console.log(String(cheapestCrossing(data[0], data.slice(1))));

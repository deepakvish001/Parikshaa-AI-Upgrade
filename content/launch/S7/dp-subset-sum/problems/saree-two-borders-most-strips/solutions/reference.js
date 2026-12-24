const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the most strips used by two borders of equal length, 0 if none.
function mostStrips(n, s) {
  const total = s.reduce((a, b) => a + b, 0);
  let best = new Int32Array(total + 1).fill(-1);
  best[0] = 0;
  for (const x of s) {
    const nxt = best.slice();
    for (let d = 0; d <= total; d++) {
      if (best[d] < 0) continue;
      if (d + x <= total) nxt[d + x] = Math.max(nxt[d + x], best[d] + 1);
      const e = Math.abs(d - x);
      if (e <= total) nxt[e] = Math.max(nxt[e], best[d] + 1);
    }
    best = nxt;
  }
  return best[0];
}

console.log(mostStrips(data[0], data.slice(1)));

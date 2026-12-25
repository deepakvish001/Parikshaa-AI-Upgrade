const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Stations are 0-indexed. h[i] is the height and f[i] the fee. Return the largest total score.
function scenicScore(n, k, h, f) {
  const best = new Array(n).fill(0);
  const up = new Int32Array(n);
  const down = new Int32Array(n);
  let uh = 0, ut = 0, dh = 0, dt = 0;
  for (let j = 1; j < n; j++) {
    const i = j - 1;
    while (ut > uh && best[up[ut - 1]] + h[up[ut - 1]] <= best[i] + h[i]) ut--;
    up[ut++] = i;
    while (dt > dh && best[down[dt - 1]] - h[down[dt - 1]] <= best[i] - h[i]) dt--;
    down[dt++] = i;
    if (up[uh] < j - k) uh++;
    if (down[dh] < j - k) dh++;
    best[j] = Math.max(best[up[uh]] + h[up[uh]] - h[j], best[down[dh]] - h[down[dh]] + h[j]) - f[j];
  }
  return best[n - 1];
}

const n = data[0];
console.log(String(scenicScore(n, data[1], data.slice(2, 2 + n), data.slice(2 + n))));

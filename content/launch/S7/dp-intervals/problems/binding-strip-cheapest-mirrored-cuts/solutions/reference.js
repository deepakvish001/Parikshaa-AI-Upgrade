const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// c[i] is the price of the cut after square i (counting from 0).
function cheapestCuts(s, c) {
  const n = s.length;
  const pal = new Uint8Array(n + 1);
  const before = new Array(n).fill(0);
  const best = new Array(n).fill(0);
  for (let j = 0; j < n; j++) {
    if (j > 0) before[j] = best[j - 1] + c[j - 1];
    let low = before[j];
    for (let i = 0; i < j; i++) {
      pal[i] = s[i] === s[j] && (j - i < 3 || pal[i + 1]) ? 1 : 0;
      if (pal[i] && before[i] < low) low = before[i];
    }
    pal[j] = 1;
    best[j] = low;
  }
  return best[n - 1];
}

console.log(String(cheapestCuts(data[0], data.slice(1).map(Number))));

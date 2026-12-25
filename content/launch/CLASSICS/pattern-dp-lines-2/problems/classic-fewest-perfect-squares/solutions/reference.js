const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minSlabs(n) {
  const best = new Int32Array(n + 1);
  for (let m = 1; m <= n; m++) {
    let low = 5;
    for (let s = 1; s * s <= m; s++) low = Math.min(low, best[m - s * s]);
    best[m] = low + 1;
  }
  return best[n];
}

console.log(String(minSlabs(data[0])));

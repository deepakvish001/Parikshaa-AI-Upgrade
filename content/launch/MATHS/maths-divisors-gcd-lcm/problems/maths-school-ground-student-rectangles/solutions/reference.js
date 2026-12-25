const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countShapes(n, maxRows, maxCols) {
  let total = 0;
  for (let d = 1; d * d <= n; d++) {
    if (n % d !== 0) continue;
    const e = n / d;
    if (d <= maxRows && e <= maxCols) total++;
    if (d !== e && e <= maxRows && d <= maxCols) total++;
  }
  return total;
}

console.log(countShapes(data[0], data[1], data[2]));

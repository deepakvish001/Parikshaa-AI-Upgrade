const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// day i: d[i] students, s[i] a missing plate, w[i] a spare plate. Return [x, cost].
function bestPlates(n, r, d, s, w) {
  let low = 0, high = 0;
  for (const need of d) high = Math.max(high, need);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let change = r * (2 * mid + 1);
    for (let i = 0; i < n; i++) change += d[i] <= mid ? w[i] : -s[i];
    if (change >= 0) high = mid;
    else low = mid + 1;
  }
  let cost = r * low * low;
  for (let i = 0; i < n; i++) cost += d[i] > low ? s[i] * (d[i] - low) : w[i] * (low - d[i]);
  return [low, cost];
}

const n = data[0], r = data[1];
const d = [], s = [], w = [];
for (let i = 0; i < n; i++) {
  d.push(data[2 + 3 * i]);
  s.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(bestPlates(n, r, d, s, w).join(" "));

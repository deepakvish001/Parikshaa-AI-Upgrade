const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest number of minutes in which p patients can be moved.
function fewestMinutes(m, p, c, t) {
  const n = c.length;
  let low = 1;
  let high = p * t.reduce((x, y) => Math.min(x, y));
  const gains = new Float64Array(n);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    for (let i = 0; i < n; i++) gains[i] = Math.min(p, c[i] * Math.floor(mid / t[i]));
    gains.sort();
    let moved = 0;
    for (let i = n - m; i < n; i++) moved += gains[i];
    if (moved >= p) high = mid;
    else low = mid + 1;
  }
  return low;
}

const [n, m, p] = data;
const c = [];
const t = [];
for (let i = 0; i < n; i++) {
  c.push(data[3 + 2 * i]);
  t.push(data[4 + 2 * i]);
}
console.log(String(fewestMinutes(m, p, c, t)));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// points is an array of [x, y] pairs. Return true or false.
function isMirrored(n, points) {
  const seen = new Set();
  let low = points[0][0];
  let high = points[0][0];
  for (const [x, y] of points) {
    seen.add(x + "," + y);
    low = Math.min(low, x);
    high = Math.max(high, x);
  }
  for (const [x, y] of points) {
    if (!seen.has(low + high - x + "," + y)) return false;
  }
  return true;
}

const n = data[0];
const points = [];
for (let i = 0; i < n; i++) points.push([data[2 * i + 1], data[2 * i + 2]]);
console.log(isMirrored(n, points) ? "YES" : "NO");

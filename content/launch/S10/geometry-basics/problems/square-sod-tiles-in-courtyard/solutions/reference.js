const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Corner i is at (x[i], y[i]). Return the number of squares.
function countSquares(x, y) {
  const n = x.length;
  let area = 0, left = x[0], right = x[0];
  for (let i = 0; i < n; i++) {
    const j = (i + n - 1) % n;
    area += x[j] * y[i] - y[j] * x[i];
    left = Math.min(left, x[i]);
    right = Math.max(right, x[i]);
  }
  const width = right - left;
  const low = new Array(width + 1).fill(0), high = new Array(width + 1).fill(0);
  for (let i = 0; i < n; i++) {
    const j = (i + n - 1) % n;
    const from = area > 0 ? j : i, to = area > 0 ? i : j;
    const ax = x[from], ay = y[from], bx = x[to], by = y[to];
    if (bx > ax) {
      for (let a = ax; a <= bx; a++) low[a - left] = Math.ceil((ay * (bx - ax) + (by - ay) * (a - ax)) / (bx - ax));
    } else if (bx < ax) {
      for (let a = bx; a <= ax; a++) high[a - left] = Math.floor((by * (ax - bx) + (ay - by) * (a - bx)) / (ax - bx));
    }
  }
  let total = 0;
  for (let a = 0; a < width; a++) {
    total += Math.max(0, Math.min(high[a], high[a + 1]) - Math.max(low[a], low[a + 1]));
  }
  return total;
}

const x = [], y = [];
for (let i = 0; i < data[0]; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(countSquares(x, y));

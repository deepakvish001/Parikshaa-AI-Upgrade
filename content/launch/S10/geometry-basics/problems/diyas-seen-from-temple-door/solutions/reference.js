const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Lamp i is at (x[i], y[i]) with height h[i]. Return how many lamps are seen.
function countSeen(x, y, h) {
  const lamps = x.map((px, i) => {
    let a = Math.abs(px), b = Math.abs(y[i]);
    while (b !== 0) [a, b] = [b, a % b];
    return [px / a, y[i] / a, a, h[i]];
  });
  lamps.sort((p, q) => p[0] - q[0] || p[1] - q[1] || p[2] - q[2]);
  let seen = 0, tallest = 0;
  for (let i = 0; i < lamps.length; i++) {
    if (i === 0 || lamps[i][0] !== lamps[i - 1][0] || lamps[i][1] !== lamps[i - 1][1]) tallest = 0;
    if (lamps[i][3] > tallest) seen++;
    tallest = Math.max(tallest, lamps[i][3]);
  }
  return seen;
}

const n = data[0];
const x = [], y = [], h = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 3 * i]);
  y.push(data[2 + 3 * i]);
  h.push(data[3 + 3 * i]);
}
console.log(countSeen(x, y, h));

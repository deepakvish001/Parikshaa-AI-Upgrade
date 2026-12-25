const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// house i is (x[i], y[i]) of postman p[i]. Return the distance or -1.
function farthestHouses(n, x, y, p) {
  const first = [-Infinity, -Infinity, -Infinity, -Infinity];
  const second = [-Infinity, -Infinity, -Infinity, -Infinity];
  const owner = [0, 0, 0, 0];
  for (let i = 0; i < n; i++) {
    const values = [x[i] + y[i], -x[i] - y[i], x[i] - y[i], -x[i] + y[i]];
    for (let d = 0; d < 4; d++) {
      const value = values[d];
      if (value > first[d]) {
        if (owner[d] !== p[i]) second[d] = first[d];
        first[d] = value;
        owner[d] = p[i];
      } else if (owner[d] !== p[i] && value > second[d]) {
        second[d] = value;
      }
    }
  }
  let best = -1;
  for (let d = 0; d < 4; d += 2) {
    const e = d + 1;
    if (owner[d] !== owner[e]) best = Math.max(best, first[d] + first[e]);
    else best = Math.max(best, first[d] + second[e], second[d] + first[e]);
  }
  return best;
}

const n = data[0];
const x = [], y = [], p = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 3 * i]);
  y.push(data[2 + 3 * i]);
  p.push(data[3 + 3 * i]);
}
console.log(farthestHouses(n, x, y, p));

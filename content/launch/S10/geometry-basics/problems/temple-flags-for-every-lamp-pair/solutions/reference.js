const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Post i is at (x[i], y[i]). Return the sum of twice the areas of all flags, as a BigInt.
function totalCloth(x, y) {
  const points = x.map((a, i) => (y[i] < 0 || (y[i] === 0 && a < 0) ? [-a, -y[i]] : [a, y[i]]));
  points.sort((p, q) => p[1] * q[0] - p[0] * q[1]);
  let total = 0n, sx = 0, sy = 0;
  for (const [a, b] of points) {
    total += BigInt(sx * b - sy * a);
    sx += a;
    sy += b;
  }
  return total;
}

const x = [], y = [];
for (let i = 0; i < data[0]; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(String(totalCloth(x, y)));

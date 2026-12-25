const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return Math.abs(a);
}

// Rope i runs from (ax[i], ay[i]) to (bx[i], by[i]). Return the number of bells.
function countBells(ax, ay, bx, by) {
  const n = ax.length;
  const bells = new Set();
  for (let i = 0; i < n; i++) {
    const rx = bx[i] - ax[i], ry = by[i] - ay[i];
    for (let j = 0; j < i; j++) {
      const sx = bx[j] - ax[j], sy = by[j] - ay[j];
      let den = rx * sy - ry * sx;
      if (den === 0) {
        if ((ax[i] === ax[j] && ay[i] === ay[j]) || (ax[i] === bx[j] && ay[i] === by[j])) bells.add(`${ax[i]},${ay[i]},1`);
        if ((bx[i] === ax[j] && by[i] === ay[j]) || (bx[i] === bx[j] && by[i] === by[j])) bells.add(`${bx[i]},${by[i]},1`);
        continue;
      }
      let t = (ax[j] - ax[i]) * sy - (ay[j] - ay[i]) * sx;
      let u = (ax[j] - ax[i]) * ry - (ay[j] - ay[i]) * rx;
      if (den < 0) {
        den = -den;
        t = -t;
        u = -u;
      }
      if (t < 0 || t > den || u < 0 || u > den) continue;
      const x = ax[i] * den + rx * t, y = ay[i] * den + ry * t;
      const g = common(common(x, y), den);
      bells.add(`${x / g},${y / g},${den / g}`);
    }
  }
  return bells.size;
}

const ax = [], ay = [], bx = [], by = [];
for (let i = 0; i < data[0]; i++) {
  ax.push(data[1 + 4 * i]);
  ay.push(data[2 + 4 * i]);
  bx.push(data[3 + 4 * i]);
  by.push(data[4 + 4 * i]);
}
console.log(countBells(ax, ay, bx, by));

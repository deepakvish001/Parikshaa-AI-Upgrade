const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(x, y) {
  while (y) [x, y] = [y, x % y];
  return x;
}

// Smallest n with p/q = m / b^n for a whole m, or -1.
function levelsNeeded(p, q, b) {
  q /= common(q, p);
  let levels = 0;
  let g = common(q, b);
  while (g > 1) {
    q /= g;
    levels++;
    g = common(q, b);
  }
  return q === 1 ? levels : -1;
}

const lines = [];
for (let i = 0; i < data[0]; i++) {
  lines.push(levelsNeeded(data[3 * i + 1], data[3 * i + 2], data[3 * i + 3]));
}
console.log(lines.join("\n"));

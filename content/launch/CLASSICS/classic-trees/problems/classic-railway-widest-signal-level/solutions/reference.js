const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Junctions 1..n, junction 1 is on top, 0 means no junction. Return the largest width.
function widestRow(n, left, right) {
  let level = [[1, 0]], best = 0;
  while (level.length) {
    const first = level[0][1];
    best = Math.max(best, level[level.length - 1][1] - first + 1);
    const below = [];
    for (const [x, slot] of level) {
      const p = slot - first;
      if (left[x]) below.push([left[x], 2 * p]);
      if (right[x]) below.push([right[x], 2 * p + 1]);
    }
    level = below;
  }
  return best;
}

const n = data[0];
const left = [0], right = [0];
for (let i = 0; i < n; i++) {
  left.push(data[1 + 2 * i]);
  right.push(data[2 + 2 * i]);
}
console.log(widestRow(n, left, right));

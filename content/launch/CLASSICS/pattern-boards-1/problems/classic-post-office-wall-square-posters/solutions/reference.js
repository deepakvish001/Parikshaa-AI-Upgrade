const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest square posters that cover an n by m wall exactly.
function fewestPosters(n, m) {
  const rows = Math.max(n, m);
  const cols = Math.min(n, m);
  const height = new Array(cols).fill(0);
  let best = rows * cols;
  const fill = (used) => {
    if (used >= best) return;
    let low = rows;
    let left = 0;
    for (let i = 0; i < cols; i++) {
      if (height[i] < low) {
        low = height[i];
        left = i;
      }
    }
    if (low === rows) {
      best = used;
      return;
    }
    if (used + 1 >= best) return;
    let widest = 1;
    while (left + widest < cols && widest < rows - low && height[left + widest] === low) widest++;
    for (let side = widest; side >= 1; side--) {
      for (let i = left; i < left + side; i++) height[i] = low + side;
      fill(used + 1);
      for (let i = left; i < left + side; i++) height[i] = low;
    }
  };
  fill(0);
  return best;
}

const out = [];
for (let k = 0; k < data[0]; k++) out.push(fewestPosters(data[2 * k + 1], data[2 * k + 2]));
console.log(out.join("\n"));

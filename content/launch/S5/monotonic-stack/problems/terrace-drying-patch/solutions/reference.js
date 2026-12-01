const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Largest rectangle under bars of width 1, with st as the stack of indices (heights rise
// from bottom to top). j == m is a bar of height 0 that pops everything.
function largestInHistogram(height, st) {
  const m = height.length;
  let top = -1;
  let best = 0;
  for (let j = 0; j <= m; j++) {
    const cur = j < m ? height[j] : 0;
    while (top >= 0 && height[st[top]] >= cur) {
      const b = st[top--];
      const left = top >= 0 ? st[top] : -1;
      const area = height[b] * (j - left - 1);
      if (area > best) best = area;
    }
    st[++top] = j;
  }
  return best;
}

function largestFreeRectangle(grid) {
  const m = grid[0].length;
  const height = new Int32Array(m); // unbroken run of free tiles in each column
  const st = new Int32Array(m + 1);
  let best = 0;
  for (const row of grid) {
    for (let c = 0; c < m; c++) height[c] = row[c] === "." ? height[c] + 1 : 0;
    best = Math.max(best, largestInHistogram(height, st));
  }
  return best;
}

const n = Number(data[0]);
const grid = data.slice(2, 2 + n);
process.stdout.write(String(largestFreeRectangle(grid)) + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Every row of grid is sorted. Return the median of all the values.
function middleScore(grid) {
  const need = Math.floor((grid.length * grid[0].length) / 2) + 1;
  let lo = grid[0][0];
  let hi = grid[0][grid[0].length - 1];
  for (const row of grid) {
    lo = Math.min(lo, row[0]);
    hi = Math.max(hi, row[row.length - 1]);
  }
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let total = 0;
    for (const row of grid) {
      let left = 0;
      let right = row.length;
      while (left < right) {
        const m = (left + right) >> 1;
        if (row[m] <= mid) left = m + 1;
        else right = m;
      }
      total += left;
    }
    if (total < need) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const r = data[0];
const c = data[1];
const grid = [];
for (let i = 0; i < r; i++) grid.push(data.slice(2 + i * c, 2 + (i + 1) * c));
console.log(middleScore(grid));

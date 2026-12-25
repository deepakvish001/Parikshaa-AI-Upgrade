const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// grid[r][c] is the token of a chair. Return the picked tokens.
function prizeTokens(grid, k) {
  const picked = [];
  let count = 0;
  let top = 0, bottom = grid.length - 1, left = 0, right = grid[0].length - 1;
  let anti = false;
  while (top <= bottom && left <= right) {
    let ring = [];
    for (let c = left; c <= right; c++) ring.push([top, c]);
    for (let r = top + 1; r <= bottom; r++) ring.push([r, right]);
    if (top < bottom && left < right) {
      for (let c = right - 1; c >= left; c--) ring.push([bottom, c]);
      for (let r = bottom - 1; r > top; r--) ring.push([r, left]);
      if (anti) ring = [ring[0], ...ring.slice(1).reverse()];
    }
    for (const [r, c] of ring) {
      count++;
      if (count % k === 0) picked.push(grid[r][c]);
    }
    top++;
    bottom--;
    left++;
    right--;
    anti = !anti;
  }
  return picked;
}

const [rows, cols, k] = data;
const grid = [];
for (let i = 0; i < rows; i++) grid.push(data.slice(3 + i * cols, 3 + (i + 1) * cols));
const picked = prizeTokens(grid, k);
console.log(picked.length ? picked.join(" ") : "-1");

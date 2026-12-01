const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let grid; // 0 for an empty cell, else the digit 1..6
let rowUsed, colUsed, boxUsed; // bit d set when digit d is already in that row / column / box

// Boxes are 2 rows by 3 columns: 3 bands of rows and 2 stacks of columns.
function boxOf(r, c) {
  return Math.floor(r / 2) * 2 + Math.floor(c / 3);
}

function countBits(x) {
  let k = 0;
  while (x) { k += x & 1; x >>= 1; }
  return k;
}

// Write digit d into (r, c) and set its three marks, or erase it and clear them.
function put(r, c, d, on) {
  const bit = 1 << d;
  grid[r][c] = on ? d : 0;
  rowUsed[r] ^= bit;
  colUsed[c] ^= bit;
  boxUsed[boxOf(r, c)] ^= bit;
}

// left empty cells remain. Return true when the grid is complete (it is then left filled in).
function fillGrid(left) {
  if (left === 0) return true;
  let bestR = -1, bestC = -1, bestCount = 7;
  for (let r = 0; r < 6; r++)
    for (let c = 0; c < 6; c++)
      if (grid[r][c] === 0) {
        const used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
        const count = 6 - countBits(used >> 1);
        if (count < bestCount) { bestR = r; bestC = c; bestCount = count; }
      }
  if (bestCount === 0) return false;
  const r = bestR, c = bestC;
  const used = rowUsed[r] | colUsed[c] | boxUsed[boxOf(r, c)];
  for (let d = 1; d <= 6; d++) {
    if ((used >> d) & 1) continue;
    put(r, c, d, true);
    if (fillGrid(left - 1)) return true;
    put(r, c, d, false);
  }
  return false;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  grid = Array.from({ length: 6 }, () => new Array(6).fill(0));
  rowUsed = new Array(6).fill(0);
  colUsed = new Array(6).fill(0);
  boxUsed = new Array(6).fill(0);
  let left = 0;
  for (let r = 0; r < 6; r++) {
    const line = data[1 + 6 * q + r];
    for (let c = 0; c < 6; c++) {
      if (line[c] === ".") left++;
      else put(r, c, Number(line[c]), true);
    }
  }
  fillGrid(left);
  for (let r = 0; r < 6; r++) out.push(grid[r].join(""));
}
process.stdout.write(out.join("\n") + "\n");

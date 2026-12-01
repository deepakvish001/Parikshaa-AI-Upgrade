const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const n = Number(data[0]);
const full = (1 << n) - 1;
// bit c of freeMask[r] is set when cell (r, c) is '.'
const freeMask = [];
for (let r = 0; r < n; r++) {
  const line = data[1 + r];
  let mask = 0;
  for (let c = 0; c < n; c++) if (line[c] === ".") mask |= 1 << c;
  freeMask.push(mask);
}

// Rows 0 .. row - 1 already hold a queen each. Bit c of cols is set when column c is taken;
// bit c of diag1 / diag2 is set when an earlier queen attacks (row, c) along a diagonal.
// Return how many ways rows row .. n - 1 can be finished.
function countPlacements(row, cols, diag1, diag2) {
  if (row === n) return 1;
  let total = 0;
  // Open columns: the cell is free and no earlier queen attacks it (blocked cells do not stop attacks).
  let avail = freeMask[row] & ~(cols | diag1 | diag2);
  while (avail) {
    const bit = avail & -avail; // the lowest open column
    avail ^= bit;
    total += countPlacements(row + 1, cols | bit, ((diag1 | bit) << 1) & full, (diag2 | bit) >> 1);
  }
  return total;
}

process.stdout.write(String(countPlacements(0, 0, 0, 0)) + "\n");

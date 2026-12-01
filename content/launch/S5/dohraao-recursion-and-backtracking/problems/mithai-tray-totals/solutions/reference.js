const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0).map(Number);

const r = data[0];
const c = data[1];
const rowNeed = data.slice(2, 2 + r);
const colNeed = data.slice(2 + r, 2 + r + c);
const rowSum = new Array(r).fill(0);
const colSum = new Array(c).fill(0);

function fill(cell) {
  // Slots 0..cell-1 (row by row) are filled. Count the ways to fill the rest.
  if (cell === r * c) return 1;
  const i = Math.floor(cell / c);
  const j = cell % c;
  const kr = c - 1 - j;
  const kc = r - 1 - i;
  // The rest of a row holds between kr and 9 * kr pieces: that bounds this slot.
  const lo = Math.max(1, rowNeed[i] - rowSum[i] - 9 * kr, colNeed[j] - colSum[j] - 9 * kc);
  const hi = Math.min(9, rowNeed[i] - rowSum[i] - kr, colNeed[j] - colSum[j] - kc);
  let total = 0;
  for (let d = lo; d <= hi; d++) {
    rowSum[i] += d;
    colSum[j] += d;
    total += fill(cell + 1);
    rowSum[i] -= d;
    colSum[j] -= d;
  }
  return total;
}

process.stdout.write(String(fill(0)) + "\n");

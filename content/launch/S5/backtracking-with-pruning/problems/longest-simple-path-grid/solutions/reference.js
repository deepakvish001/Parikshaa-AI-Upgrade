const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The grid is stored flat, with a border of walls around it, so a cell is one number p and
// its four neighbours are p + W, p - 1, p + 1, p - W. No bounds checks are needed.
const rows = Number(data[0]), cols = Number(data[1]);
const W = cols + 2;
const size = (rows + 2) * W;
const free = new Uint8Array(size); // 1 for an open cell that the current path has not used
const seen = new Int32Array(size);
const stack = new Int32Array(size);
let start = 0, endCell = 0, best = -1, stampNow = 0, reachCount = 0;
for (let r = 0; r < rows; r++) {
  const line = data[2 + r];
  for (let c = 0; c < cols; c++) {
    const p = (r + 1) * W + (c + 1);
    if (line[c] !== "#") free[p] = 1;
    if (line[c] === "S") start = p;
    if (line[c] === "E") endCell = p;
  }
}
// The four moves: down, left, right, up.
const steps = [W, -1, 1, -W];

// Flood fill from p through free cells. reachCount gets the number of free cells reachable
// from p (not counting p); the return value says whether E is one of them. The fill does not
// go on past E: a path ends at E, so cells behind it are no use.
function reach(p) {
  stampNow++;
  seen[p] = stampNow;
  let top = 0;
  stack[top++] = p;
  let cnt = 0, found = false;
  while (top > 0) {
    const x = stack[--top];
    for (const d of steps) {
      const y = x + d;
      if (free[y] && seen[y] !== stampNow) {
        seen[y] = stampNow;
        cnt++;
        if (y === endCell) found = true;
        else stack[top++] = y;
      }
    }
  }
  reachCount = cnt;
  return found;
}

// The path so far has length cells, ends at p, and its cells are marked not free.
// Try every way to go on to E, and keep the longest in best.
function walk(p, length) {
  if (p === endCell) {
    best = Math.max(best, length);
    return;
  }
  const found = reach(p);
  const cnt = reachCount;
  if (!found) return;
  if (length + cnt <= best) return;
  for (const d of steps) {
    const q = p + d;
    if (free[q]) {
      free[q] = 0;
      walk(q, length + 1);
      free[q] = 1;
    }
  }
}

free[start] = 0;
walk(start, 1);
process.stdout.write(best + "\n");

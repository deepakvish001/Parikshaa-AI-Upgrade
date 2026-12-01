const lines = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(lines[0]);
const cur = [];
const want = [];
for (let i = 0; i < n; i++) cur.push(lines[1 + i].split(""));
for (let i = 0; i < n; i++) want.push(lines[1 + n + i]);

// How many cells of the turned stencil differ from the picture.
function countDiff() {
  let diff = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      if (cur[i][j] !== want[i][j]) diff++;
  return diff;
}

// In place: transpose, then reverse each row. That is 1 clockwise quarter turn.
function rotateClockwise() {
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++) {
      const t = cur[i][j];
      cur[i][j] = cur[j][i];
      cur[j][i] = t;
    }
  for (const row of cur) row.reverse();
}

let ans = -1;
// Try 0, 90, 180, 270 in this order, so the first match is the smallest turn.
for (let step = 0; step < 4; step++) {
  if (countDiff() === 0) {
    ans = 90 * step;
    break;
  }
  rotateClockwise();
}
process.stdout.write(ans + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let masks = [];  // masks[i]: the good student patterns of row i (bit j = seat j)
let rest = [];   // rest[i]: the most students rows i..r-1 can hold, each row on its own

function bitsOf(x) {
  let b = 0;
  while (x) {
    b += x & 1;
    x >>= 1;
  }
  return b;
}

// Counts the ways to seat left more students in rows i, i+1, ..., when row i-1 holds pattern prev.
function countRows(i, prev, left) {
  // Base case: every student has a seat; the rows from i on stay empty.
  if (left === 0) return 1;
  // Capacity prune: even the fullest rows from i to the end cannot seat everyone left.
  if (left > rest[i]) return 0;
  let total = 0;
  for (const row of masks[i]) {
    const need = bitsOf(row);
    if (need > left) continue;
    // No student diagonally behind a student of the row in front.
    if (((row << 1) & prev) || ((row >> 1) & prev)) continue;
    total += countRows(i + 1, row, left - need);
  }
  return total;
}

function countSeatings(hall, m) {
  const r = hall.length;
  const c = hall[0].length;
  masks = [];
  for (let i = 0; i < r; i++) {
    let broken = 0;
    for (let j = 0; j < c; j++) if (hall[i][j] === "#") broken |= 1 << j;
    // Good rows: no two students side by side, nobody on a broken seat.
    const good = [];
    for (let row = 0; row < 1 << c; row++) if ((row & (row >> 1)) === 0 && (row & broken) === 0) good.push(row);
    masks.push(good);
  }
  rest = new Array(r + 1).fill(0);
  for (let i = r - 1; i >= 0; i--) rest[i] = rest[i + 1] + Math.max(...masks[i].map(bitsOf));
  return countRows(0, 0, m);
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const r = Number(data[pos]);
  const m = Number(data[pos + 2]);
  pos += 3;
  const hall = data.slice(pos, pos + r);
  pos += r;
  out.push(String(countSeatings(hall, m)));
}
process.stdout.write(out.join("\n") + "\n");

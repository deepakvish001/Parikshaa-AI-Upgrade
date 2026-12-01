const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Box i is block i + 1, which has (i + 1) * (i + 1) students. 10^10 is still an exact
// JavaScript number (below 2^53), so a plain multiply is safe here.
function fillSquares(sq) {
  const n = sq.length;
  for (let i = 0; i < n; i++) {
    const side = i + 1;
    sq[i] = side * side;
  }
}

// Block k (counted from 1) lives in box k - 1.
function kthSquare(sq, k) {
  return sq[k - 1];
}

const n = Number(data[0]), q = Number(data[1]);
const sq = new Array(n).fill(0);
fillSquares(sq);
const out = [];
for (let p = 0; p < q; p++) {
  const k = Number(data[2 + p]);
  out.push(String(kthSquare(sq, k)));
}
process.stdout.write(out.join("\n") + "\n");

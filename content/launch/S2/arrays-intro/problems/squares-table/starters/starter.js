const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Fill every box i with the number of students in block i + 1, that is (i + 1) * (i + 1).
function fillSquares(sq) {
  // TODO: your code here
}

// Return the number of students in block k (k is counted from 1), read from sq.
function kthSquare(sq, k) {
  // TODO: your code here
  return 0;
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

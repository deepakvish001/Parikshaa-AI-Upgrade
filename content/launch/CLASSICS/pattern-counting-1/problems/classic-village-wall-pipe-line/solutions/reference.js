const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rows[r] holds the widths of row r from left to right.
function fewestCut(rows) {
  const joints = new Map();
  let best = 0;
  for (const row of rows) {
    let x = 0;
    for (let i = 0; i + 1 < row.length; i++) {
      x += row[i];
      const now = (joints.get(x) || 0) + 1;
      joints.set(x, now);
      if (now > best) best = now;
    }
  }
  return rows.length - best;
}

const rows = [];
let at = 1;
for (let r = 0; r < data[0]; r++) {
  const k = data[at];
  rows.push(data.slice(at + 1, at + 1 + k));
  at += 1 + k;
}
console.log(fewestCut(rows));

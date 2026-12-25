const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the moves as [a, b, c, d], places numbered from 1.
function swapSections(p) {
  const n = p.length;
  const moves = [];
  for (let i = 0; i < n; i++) {
    let j = i;
    while (p[j] !== i + 1) j++;
    if (j === i) continue;
    let s = i;
    for (let x = i + 1; x < j; x++) if (p[x] > p[s]) s = x;
    const y = p[s];
    let q = n;
    if (y < n) {
      q = j;
      while (p[q] !== y + 1) q++;
    }
    const part = p.slice(j, q).concat(p.slice(s + 1, j), p.slice(i, s + 1));
    for (let x = 0; x < part.length; x++) p[i + x] = part[x];
    moves.push([i + 1, s + 1, j + 1, q]);
  }
  return moves;
}

const out = [];
let at = 1;
for (let c = 0; c < data[0]; c++) {
  const n = data[at];
  const moves = swapSections(data.slice(at + 1, at + 1 + n));
  at += n + 1;
  out.push(String(moves.length));
  for (const m of moves) out.push(m.join(" "));
}
console.log(out.join("\n"));

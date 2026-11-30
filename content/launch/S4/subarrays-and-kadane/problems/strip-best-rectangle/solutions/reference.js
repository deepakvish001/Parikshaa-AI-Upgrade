const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
// Every total is at most 2 * 10^14 in size, below 2^53, so a plain Number holds it exactly.
const col = new Float64Array(m);
let best = -Infinity;   // never start at 0: every block may lose money
for (let top = 0; top < n; top++) {
  col.fill(0);
  for (let bot = top; bot < n; bot++) {
    const base = 2 + bot * m;
    let cur = 0;
    for (let j = 0; j < m; j++) {
      col[j] += data[base + j];                 // column total of rows top..bot
      cur = cur > 0 ? cur + col[j] : col[j];    // Kadane: extend or start fresh
      if (cur > best) best = cur;
    }
  }
}
process.stdout.write(String(best) + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const a = data[pos++], b = data[pos++], x = data[pos++];
  if (x > 2 * Math.min(a, b)) {
    out.push("-1");
    continue;
  }
  let big = "0", small = "1", p = a, q = b;
  if (a < b) { big = "1"; small = "0"; p = b; q = a; }
  const runs = x + 1, nbig = Math.floor((runs + 1) / 2), nsmall = Math.floor(runs / 2);
  const s = [];
  for (let j = 0; j < runs; j++) {
    if (j % 2 === 0) s.push(big.repeat(j === 0 ? p - (nbig - 1) : 1));
    else s.push(small.repeat(j === 1 ? q - (nsmall - 1) : 1));
  }
  out.push(s.join(""));
}
process.stdout.write(out.join("\n") + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const n = data[pos++], k = data[pos++];
  // zig-zag over the tiles 1..k+1, then the tiles k+2..n in order
  const p = [];
  let lo = 1, hi = k + 1;
  while (lo <= hi) {
    p.push(lo++);
    if (lo <= hi) p.push(hi--);
  }
  for (let v = k + 2; v <= n; v++) p.push(v);
  out.push(p.join(" "));
}
process.stdout.write(out.join("\n") + "\n");

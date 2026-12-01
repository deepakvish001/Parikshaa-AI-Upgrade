const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const odd = new Array(n), ex = new Array(n);
  for (let i = 0; i < n; i++) {
    let x = Number(data[pos++]), e = 0;
    // Write x = odd * 2^e with an odd part. Doubling only raises e.
    while (x % 2 === 0) { x /= 2; e++; }
    odd[i] = x; ex[i] = e;
  }
  let same = true, top = 0;
  for (let i = 0; i < n; i++) {
    if (odd[i] !== odd[0]) same = false;
    if (ex[i] > top) top = ex[i];
  }
  let moves = 0;
  for (let i = 0; i < n; i++) moves += top - ex[i];
  out.push(same ? String(moves) : "-1");
}
process.stdout.write(out.join("\n") + "\n");

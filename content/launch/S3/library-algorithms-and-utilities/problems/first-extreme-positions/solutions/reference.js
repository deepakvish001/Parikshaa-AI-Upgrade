// 1 pass over days l..r per question: < keeps the first lowest, >= moves to the last highest.
// Profits are at most 10^9 in size, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const q = data[1];
const a = [0].concat(data.slice(2, 2 + n)); // a[d] is day d
const out = [];
let pos = 2 + n;
for (let j = 0; j < q; j++) {
  const l = data[pos];
  const r = data[pos + 1];
  pos += 2;
  let p = l;
  let t = l;
  for (let d = l + 1; d <= r; d++) {
    if (a[d] < a[p]) p = d;
    if (a[d] >= a[t]) t = d;
  }
  out.push(p + " " + t);
}
process.stdout.write(out.join("\n") + "\n");

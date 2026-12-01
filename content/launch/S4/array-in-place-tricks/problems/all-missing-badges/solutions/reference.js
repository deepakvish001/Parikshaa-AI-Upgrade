const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// Number v owns index v - 1. Seeing v makes a[v - 1] negative; read v with Math.abs.
for (let i = 0; i < n; i++) {
  const v = Math.abs(a[i]);
  if (a[v - 1] > 0) a[v - 1] = -a[v - 1];
}
// A cell that is still positive was never marked: its number i + 1 is on no badge.
const missing = [];
for (let i = 0; i < n; i++) {
  if (a[i] > 0) missing.push(i + 1);
}
process.stdout.write((missing.length ? missing.join(" ") : "NONE") + "\n");

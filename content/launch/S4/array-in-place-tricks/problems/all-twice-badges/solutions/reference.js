const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
// Card v owns index v - 1: negative after its first scan. Read every card with Math.abs.
const twice = [];
for (let i = 0; i < n; i++) {
  const v = Math.abs(a[i]);
  if (a[v - 1] < 0) twice.push(v);
  else a[v - 1] = -a[v - 1];
}
// Numeric sort: the default sort compares as strings.
twice.sort((x, y) => x - y);
process.stdout.write((twice.length ? twice.join(" ") : "NONE") + "\n");

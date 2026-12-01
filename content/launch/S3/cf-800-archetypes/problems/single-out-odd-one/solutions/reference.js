// 2 of the first 3 weights are the common weight; print the 1 position that differs.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  const common = a[0] === a[1] || a[0] === a[2] ? a[0] : a[1];
  for (let i = 0; i < n; i++) {
    if (a[i] !== common) {
      out.push(String(i + 1));
      break;
    }
  }
}
process.stdout.write(out.join("\n") + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  // Values and differences stay below 2^53, so plain numbers are exact here.
  const a = new Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  let best = 0;
  if (n > 2) {
    a.sort((x, y) => x - y);
    best = Math.min(a[n - 1] - a[1], a[n - 2] - a[0]);
  }
  out.push(String(best));
}
process.stdout.write(out.join("\n") + "\n");

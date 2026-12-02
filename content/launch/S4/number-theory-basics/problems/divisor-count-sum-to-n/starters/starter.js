const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const q = data[0];
const out = [];
for (let i = 1; i <= q; i++) {
  const n = data[i];
  out.push(0);   // TODO: d(1) + d(2) + ... + d(n)
}
process.stdout.write(out.join("\n") + "\n");

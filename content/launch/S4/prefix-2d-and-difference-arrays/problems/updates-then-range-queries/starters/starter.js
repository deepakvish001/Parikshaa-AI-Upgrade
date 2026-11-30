const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++], q = data[pos++];
const a = [0];   // a[1..n]
for (let i = 1; i <= n; i++) a.push(data[pos++]);
for (let k = 0; k < m; k++) {
  const l = data[pos++], r = data[pos++], x = data[pos++];
  // TODO: record the update "add x to shelves l..r"
}
// TODO: build what you need for the questions
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  out.push(0);   // TODO: the total stock of shelves l..r
}
process.stdout.write(out.join("\n") + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);
pos += n;
// TODO: prepare what you need from a here
const out = [];
for (let k = 0; k < q; k++) {
  const x = data[pos++];
  const found = false;   // TODO: is some tray priced exactly x?
  out.push(found ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const t = [];   // seconds each problem needs
for (let i = 0; i < n; i++) t.push(data[pos++]);
// TODO: prepare what you need from t here
const out = [];
for (let j = 0; j < q; j++) {
  const b = data[pos++];
  out.push("0 0");   // TODO: the most problems that fit in b seconds, and their time
}
process.stdout.write(out.join("\n") + "\n");

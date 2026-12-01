const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const f = [0];   // f[i] = fare from stop i to stop i + 1, i = 1..n - 1
for (let i = 1; i < n; i++) f.push(data[pos++]);
// TODO: prepare what you need from f here
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], b = data[pos++];
  out.push(0);   // TODO: the farthest stop r >= l whose fare from l is at most b
}
process.stdout.write(out.join("\n") + "\n");

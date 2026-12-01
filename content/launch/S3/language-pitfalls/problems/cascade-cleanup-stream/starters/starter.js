// The template: read all of stdin, walk the tokens with 1 pointer, answers joined once.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const n = Number(data[p++]);
let m = Number(data[p++]);
const par = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) par[i] = Number(data[p++]);
const out = [];
while (m-- > 0) {
  const t = Number(data[p++]);
  const v = t === 2 ? 0 : Number(data[p++]);
  const res = 0; // TODO: answer order t (1: close v, 2: open records, 3: open children of v)
  out.push(res);
}
process.stdout.write(out.join("\n") + "\n");

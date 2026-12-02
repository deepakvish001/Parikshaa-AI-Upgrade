const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
const a = data.slice(2, 2 + n);
// TODO: prepare what you need from the codes here
const out = [];
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  const even = 0, odd = 0;   // TODO: count the stretches inside l..r
  out.push(even + " " + odd);
}
process.stdout.write(out.join("\n") + "\n");

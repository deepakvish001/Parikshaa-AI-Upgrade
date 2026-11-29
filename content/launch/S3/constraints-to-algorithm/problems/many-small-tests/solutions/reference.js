// One table for all vans, made once; after each van only the slots it used are cleared.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const seen = new Uint8Array(1000001);
const t = data[0];
let pos = 1;
const out = [];
for (let k = 0; k < t; k++) {
  const n = data[pos];
  const start = pos + 1;
  pos = start + n;
  let count = 0;
  for (let i = start; i < pos; i++) {
    if (!seen[data[i]]) {
      seen[data[i]] = 1;
      count++;
    }
  }
  for (let i = start; i < pos; i++) seen[data[i]] = 0;
  out.push(count);
}
process.stdout.write(out.join("\n") + "\n");

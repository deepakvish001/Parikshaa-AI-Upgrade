const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]), q = Number(data[pos++]);
const a = data.slice(pos, pos + n);   // the diary names in dictionary order
pos += n;
const out = [];
for (let k = 0; k < q; k++) {
  const p = data[pos++];
  out.push(0);   // TODO: how many names start with p
}
process.stdout.write(out.join("\n") + "\n");

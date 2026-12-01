const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]), q = Number(data[pos++]);
const a = data.slice(pos, pos + n);   // the names of the sorted book
pos += n;
const out = [];
for (let k = 0; k < q; k++) {
  const x = data[pos++], y = data[pos++];
  out.push(0);   // TODO: the number of lines from the first x to the last y, or 0
}
process.stdout.write(out.join("\n") + "\n");

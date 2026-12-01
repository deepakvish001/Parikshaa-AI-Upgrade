const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);   // today's sheet: a sorted list, turned at 1 point
pos += n;
const out = [];
for (let t = 0; t < q; t++) {
  const x = data[pos++];
  out.push(0);   // TODO: the 1-based position of x on the sheet, or -1
}
process.stdout.write(out.join("\n") + "\n");

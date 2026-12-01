const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const regs = [];
for (let r = 0; r < 3; r++) {
  const k = data[pos++];
  regs.push(data.slice(pos, pos + k));
  pos += k;
}
const ans = [];
// TODO: the different ids that appear in at least 2 of the 3 registers, in increasing order
let out = ans.length + "\n";
if (ans.length) out += ans.join(" ") + "\n";
process.stdout.write(out);

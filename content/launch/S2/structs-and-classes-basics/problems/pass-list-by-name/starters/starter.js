const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return an array with the index of every student whose marks are at least p, in input order.
function passIndexes(cls, p) {
  const idx = [];
  // TODO: your code here
  return idx;
}

const n = Number(data[0]), p = Number(data[1]);
const cls = [];
for (let i = 0; i < n; i++) cls.push({ name: data[2 + 2 * i], marks: Number(data[3 + 2 * i]) });
const idx = passIndexes(cls, p);
const out = [];
for (const i of idx) out.push(cls[i].name);
if (idx.length === 0) out.push("NONE");
out.push(String(idx.length));
process.stdout.write(out.join("\n") + "\n");

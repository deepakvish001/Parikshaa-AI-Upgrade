// JavaScript has no sorted set. A Set keeps each name once; show sorts a copy. The default
// sort compares strings in dictionary order, which is right for lowercase names.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const roster = new Set();
const out = [];
let pos = 1;
for (let k = 0; k < q; k++) {
  const op = data[pos++];
  if (op === "show") {
    const names = [...roster].sort();
    out.push(names.length ? names.join(" ") : "EMPTY");
    continue;
  }
  const name = data[pos++];
  if (op === "add") roster.add(name);
  else roster.delete(name);
}
process.stdout.write(out.join("\n") + "\n");

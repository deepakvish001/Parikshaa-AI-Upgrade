// A JavaScript array with a head index is a queue: push joins at the back, and serving reads
// line[head] and moves head on. Array.shift() would move every name on each serve.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const line = [];
let head = 0;
const out = [];
let p = 1;
for (let i = 0; i < q; i++) {
  const cmd = data[p++];
  if (cmd === "join") {
    line.push(data[p++]);
  } else if (cmd === "serve") {
    if (head === line.length) out.push("NOBODY");
    else out.push(line[head++]);
  } else {
    out.push(String(line.length - head));
  }
}
process.stdout.write(out.join("\n") + "\n");

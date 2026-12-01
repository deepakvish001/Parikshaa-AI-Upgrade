const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const h = [], k = [];
for (let p = 0; p < n; p++) {
  h.push(data[1 + 2 * p]);
  k.push(data[2 + 2 * p]);
}
const line = [];   // TODO: the ids (1-based), front to back
process.stdout.write(line.join(" ") + "\n");

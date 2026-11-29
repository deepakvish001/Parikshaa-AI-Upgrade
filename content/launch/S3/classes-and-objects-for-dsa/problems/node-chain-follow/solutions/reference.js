const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const h = Number(data[1]);
// Slot 0 stays empty, so card i lives at nodes[i].
const nodes = new Array(n + 1);
for (let i = 1; i <= n; i++) nodes[i] = { value: Number(data[2 * i]), next: Number(data[2 * i + 1]) };
const out = [];
for (let cur = h; cur !== 0; cur = nodes[cur].next) out.push(nodes[cur].value);
process.stdout.write(out.join(" ") + "\n");

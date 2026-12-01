// Array.prototype.sort is stable (since ES2019), so equal classes keep the input order.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const p = [];
for (let i = 0; i < n; i++) p.push([data[1 + 2 * i], Number(data[2 + 2 * i])]);
p.sort((x, y) => x[1] - y[1]);
process.stdout.write(p.map((q) => q[0] + " " + q[1]).join("\n") + "\n");

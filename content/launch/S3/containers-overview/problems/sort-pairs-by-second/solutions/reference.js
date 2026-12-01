// All values are at most 10^9, far below 2^53, so Number is exact and a - b cannot go wrong here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const orders = [];
for (let i = 0; i < n; i++) orders.push([data[1 + 2 * i], data[2 + 2 * i]]);
orders.sort((x, y) => (x[1] !== y[1] ? x[1] - y[1] : x[0] - y[0]));
process.stdout.write(orders.map((o) => `${o[0]} ${o[1]}`).join("\n") + "\n");

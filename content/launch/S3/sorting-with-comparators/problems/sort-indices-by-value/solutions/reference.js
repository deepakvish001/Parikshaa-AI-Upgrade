const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const bal = new Array(n);
for (let i = 0; i < n; i++) bal[i] = Number(data[1 + i]);
const order = Array.from({ length: n }, (_, i) => i);
// Lower balance first, then the smaller position. Balances are at most 2 * 10^9 in size, so
// bal[i] - bal[j] is at most 4 * 10^9: exact in a JavaScript number.
order.sort((i, j) => (bal[i] !== bal[j] ? bal[i] - bal[j] : i - j));
process.stdout.write(order.map((i) => i + 1).join(" ") + "\n");

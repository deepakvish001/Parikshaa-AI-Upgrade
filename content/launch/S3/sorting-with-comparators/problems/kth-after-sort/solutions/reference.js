const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const prices = new Array(n);
for (let i = 0; i < n; i++) prices[i] = Number(data[2 + i]);
// Without a compare function JavaScript sorts by text ("10" before "9"), so give it one:
// a negative result puts a first. Prices are at most 10^9, so a - b is exact.
prices.sort((a, b) => a - b);
const out = new Array(q);
for (let i = 0; i < q; i++) out[i] = prices[Number(data[2 + n + i]) - 1];
process.stdout.write(out.join("\n") + "\n");

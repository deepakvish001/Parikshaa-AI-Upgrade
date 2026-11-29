// Ids are at most 10^9, so Number keeps them exactly. A Set keeps each value once.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const seen = new Set();
for (let i = 1; i <= n; i++) seen.add(Number(data[i]));
process.stdout.write(seen.size + "\n");

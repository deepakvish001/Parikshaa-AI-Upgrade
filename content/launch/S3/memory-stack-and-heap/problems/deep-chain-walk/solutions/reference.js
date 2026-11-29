// p_i < i: one loop in index order, no recursion. Depths stay below 10^5, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const depth = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) depth[i] = depth[Number(data[i - 1])] + 1;
const out = [];
for (let i = 1; i <= n; i++) out.push(depth[i]);
process.stdout.write(out.join(" ") + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const P = BigInt(data[1]);
const t = [];
for (let i = 0; i < n; i++) t.push(BigInt(data[2 + i]));
let ans = 0n;
// TODO: the smallest whole minute T by which at least P batches are ready (minutes can pass 2^53: use BigInt)
process.stdout.write(ans.toString() + "\n");

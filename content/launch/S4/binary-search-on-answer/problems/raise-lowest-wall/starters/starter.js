const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const B = BigInt(data[1]);
const h = [];
for (let i = 0; i < n; i++) h.push(BigInt(data[2 + i]));
let ans = 0n;
// TODO: the highest level x such that every section can reach x with at most B bags (values pass 2^53: use BigInt)
process.stdout.write(ans.toString() + "\n");

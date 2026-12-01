const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tokens[0]), m = Number(tokens[1]), k = Number(tokens[2]);
const S = BigInt(tokens[3]);   // S can be up to 10^18, more than a Number holds exactly
const a = [];   // a[i][j], 0-based
for (let i = 0; i < n; i++) a.push(tokens.slice(4 + i * m, 4 + (i + 1) * m).map(Number));
let count = 0;
// TODO: count the k x k squares whose total rent is at most S
process.stdout.write(count + "\n");

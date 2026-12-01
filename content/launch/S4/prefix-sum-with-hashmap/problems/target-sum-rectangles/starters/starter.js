const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], k = data[2];
const g = [];   // g[row][col], 0-based
for (let i = 0; i < n; i++) g.push(data.slice(3 + i * m, 3 + (i + 1) * m));
let ans = 0;
// TODO: count the blocks whose total profit is k
process.stdout.write(ans + "\n");

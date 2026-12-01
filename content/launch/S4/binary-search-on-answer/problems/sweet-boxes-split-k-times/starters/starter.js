const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);
let ans = 0;
// TODO: the smallest possible size of the largest box after at most k splits
process.stdout.write(ans + "\n");

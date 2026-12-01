const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const t = data.slice(2, 2 + n);   // t[0..n-1], the readings minute by minute
let best = 0;
// TODO: the longest stretch of minutes whose highest minus lowest reading is at most k
process.stdout.write(best + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const b = data.slice(1, 1 + n);
let best = 0, bestCnt = 0;
// TODO: find the most common change b[i + 1] - b[i] (the smaller one on a tie) and its count
process.stdout.write(best + " " + bestCnt + "\n");

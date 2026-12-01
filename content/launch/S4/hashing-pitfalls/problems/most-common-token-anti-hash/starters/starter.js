const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = data.slice(1, 1 + n);   // tags as strings: they go past 2^53
let best = "0", bestC = 0;
// TODO: find the most read tag (the smallest one on a tie) and its count
process.stdout.write(best + " " + bestC + "\n");

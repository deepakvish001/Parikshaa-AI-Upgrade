const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // s[0..n-1]: "G" for a good day, "B" for a bad day
let best = 0;
// TODO: the length of the longest stretch with more good days than bad days
process.stdout.write(best + "\n");

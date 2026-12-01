const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // s[0..n-1], each '1' or '0'
let best = 0;
// TODO: the longest run of '1's left after striking out exactly 1 day
process.stdout.write(best + "\n");

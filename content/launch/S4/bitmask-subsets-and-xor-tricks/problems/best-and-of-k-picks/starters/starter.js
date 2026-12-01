const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);
let ans = 0;
// TODO: the largest AND of k packet codes
process.stdout.write(ans + "\n");

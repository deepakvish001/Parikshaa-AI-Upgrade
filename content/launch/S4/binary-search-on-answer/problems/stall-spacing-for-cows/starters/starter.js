const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], c = data[1];
const x = data.slice(2, 2 + n);
// TODO: the largest smallest distance between two of the c cows
let ans = 0;
process.stdout.write(ans + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const c = data.slice(2, 2 + n);
let total = 0;
// TODO: count the blocks in which no colour appears more than k times
process.stdout.write(total + "\n");

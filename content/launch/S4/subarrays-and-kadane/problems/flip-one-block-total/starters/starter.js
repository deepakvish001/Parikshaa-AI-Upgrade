const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
let ans = 0;
// TODO: the largest total of the ledger after flipping at most 1 block
process.stdout.write(ans + "\n");

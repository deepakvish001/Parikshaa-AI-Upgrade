const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], k = data[pos++];
const w = data.slice(pos, pos + n);
let pairs = 0;
// TODO: the largest number of pairs whose total load is a multiple of k
process.stdout.write(pairs + "\n");

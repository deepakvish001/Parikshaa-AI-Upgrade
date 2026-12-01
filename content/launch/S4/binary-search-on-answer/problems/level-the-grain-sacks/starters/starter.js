const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
// TODO: print the smallest possible weight of the heaviest sack
process.stdout.write("0\n");

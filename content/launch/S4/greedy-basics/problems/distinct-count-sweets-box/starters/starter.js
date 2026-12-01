const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const c = data.slice(1, 1 + n);
let removed = 0;
// TODO: the fewest sweets to take out so that no 2 kinds left have the same count
process.stdout.write(removed + "\n");

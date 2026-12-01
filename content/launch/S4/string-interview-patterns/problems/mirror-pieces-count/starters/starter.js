const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // the bangle row: n lowercase letters
let total = 0;
// TODO: count every mirror piece, by position
process.stdout.write(total + "\n");

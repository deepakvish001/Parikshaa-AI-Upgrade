const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
let best = 0;
// TODO: the best total of a block of songs, with at most 1 song dropped from inside it
process.stdout.write(best + "\n");

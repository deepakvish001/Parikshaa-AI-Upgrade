const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
// TODO: find the shortest block of stalls l..r (1-based) that sells every sweet of the row,
// the leftmost one on a tie
const l = 0, r = 0;
process.stdout.write(`${l} ${r}\n`);

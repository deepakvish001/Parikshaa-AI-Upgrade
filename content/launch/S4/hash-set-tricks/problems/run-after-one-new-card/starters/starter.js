const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // the card numbers
// TODO: the longest chain after buying at most 1 new card
const best = 0;
process.stdout.write(best + "\n");

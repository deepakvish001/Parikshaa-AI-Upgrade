const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // the chant: n lowercase letters
// TODO: find the longest mirror piece (the leftmost one on a tie)
const best = "";
process.stdout.write(best.length + "\n" + best + "\n");

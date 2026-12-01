const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = data[0], p = data[1];
// TODO: find the shortest piece of t that holds every letter of p (with its count),
// the leftmost one on a tie, or NONE
const answer = "";
process.stdout.write(answer + "\n");

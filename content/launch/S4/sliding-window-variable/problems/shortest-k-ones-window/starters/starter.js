const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), k = Number(data[1]);
const s = data[2];
// TODO: among the shortest stretches with exactly k lit lamps, find the smallest one
// in dictionary order, or NONE
const answer = "";
process.stdout.write(answer + "\n");

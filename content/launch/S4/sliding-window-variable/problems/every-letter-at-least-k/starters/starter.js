const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]), k = Number(data[1]);
const s = data[2];   // the n beads, one lowercase letter each
let best = 0;
// TODO: find the length of the longest piece in which every letter that appears, appears at least k times
console.log(best);

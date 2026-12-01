const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // the n boxes, one lowercase letter (colour) each
let best = 0;
// TODO: find the length of the longest stretch in which every letter appears an even number of times
console.log(best);

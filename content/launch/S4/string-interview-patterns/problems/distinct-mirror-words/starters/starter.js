const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // the chalk line: n lowercase letters
let count = 0;
// TODO: count the different mirror words (pieces that read the same backwards) in s
console.log(count);

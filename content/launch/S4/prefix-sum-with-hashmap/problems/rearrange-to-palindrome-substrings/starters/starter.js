const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // the n blocks, one lowercase letter each
let total = 0;
// TODO: count the stretches whose letters can be rearranged into a palindrome
console.log(String(total));

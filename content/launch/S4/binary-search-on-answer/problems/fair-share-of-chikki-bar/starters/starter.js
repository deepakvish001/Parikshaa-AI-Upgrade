const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const s = data.slice(2, 2 + n);
let ans = 0;
// TODO: the largest possible sweetness of the least sweet of the k + 1 parts
console.log(String(ans));

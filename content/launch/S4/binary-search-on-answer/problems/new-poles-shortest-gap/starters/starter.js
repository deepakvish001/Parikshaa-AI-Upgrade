const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const p = data.slice(2, 2 + n);
let ans = 0;
// TODO: the smallest possible longest gap with at most k new poles
console.log(String(ans));

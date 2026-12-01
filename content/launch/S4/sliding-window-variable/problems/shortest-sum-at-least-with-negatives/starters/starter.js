const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);   // a[0..n-1], the result of each day
let best = -1;
// TODO: find the length of the shortest block of days whose total is at least k
console.log(best);

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], p = data[1];
const a = data.slice(2, 2 + n);   // a[0..n-1]: the earnings of days 1..n
// TODO: the length of the shortest stretch to give away, 0 or -1
console.log(0);

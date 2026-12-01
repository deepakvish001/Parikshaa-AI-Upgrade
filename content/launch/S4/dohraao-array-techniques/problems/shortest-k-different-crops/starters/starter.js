const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);   // a[0..n-1], the crop of each field
let best = 0;
// TODO: the length of the shortest stretch of fields with at least k different crops, or -1
process.stdout.write(best + "\n");

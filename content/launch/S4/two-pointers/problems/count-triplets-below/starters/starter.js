const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], x = data[1];
const t = data.slice(2, 2 + n);   // t[0..n-1], the time of each question
let count = 0;
// TODO: count the sets of 3 different questions whose total time is less than x
process.stdout.write(count + "\n");

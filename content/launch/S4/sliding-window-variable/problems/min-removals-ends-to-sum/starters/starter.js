const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const x = Number(data[1]);
const w = data.slice(2, 2 + n).map(Number);   // w[0..n-1], the loads from front to back
let ans = 0;
// TODO: the fewest end wagons that hold exactly x tonnes, or -1
process.stdout.write(ans + "\n");

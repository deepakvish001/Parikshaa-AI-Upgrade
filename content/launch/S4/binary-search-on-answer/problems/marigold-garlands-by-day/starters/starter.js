const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], k = data[2];
const b = data.slice(3, 3 + n);
// TODO: the smallest day on which m garlands of k neighbouring flowers can be made, or -1
let ans = 0;
process.stdout.write(ans + "\n");

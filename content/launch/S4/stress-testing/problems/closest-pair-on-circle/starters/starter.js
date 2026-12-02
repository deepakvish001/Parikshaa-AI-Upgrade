const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], L = data[1];
const p = data.slice(2, 2 + n);
let ans = 0;
// TODO: the smallest distance between 2 different lamps along the loop
process.stdout.write(ans + "\n");

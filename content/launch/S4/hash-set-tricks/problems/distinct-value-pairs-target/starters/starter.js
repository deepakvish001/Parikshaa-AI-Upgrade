const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], t = data[1];
const a = data.slice(2, 2 + n);
let jodis = 0;
// TODO: count the different pairs of numbers {u, v}, u <= v, with u + v = t
process.stdout.write(jodis + "\n");

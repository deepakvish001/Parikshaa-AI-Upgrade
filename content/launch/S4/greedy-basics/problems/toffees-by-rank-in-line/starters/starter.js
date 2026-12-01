const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const marks = data.slice(1, 1 + n);
let total = 0;
// TODO: the fewest toffees in total
process.stdout.write(total + "\n");

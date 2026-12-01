const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
const h = data.slice(2, 2 + n);           // hunger levels
const s = data.slice(2 + n, 2 + n + m);   // laddoo sizes
let fed = 0;
// TODO: the largest number of children who can be fed
process.stdout.write(fed + "\n");

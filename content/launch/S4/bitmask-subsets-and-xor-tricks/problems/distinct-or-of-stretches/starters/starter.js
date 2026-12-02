const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
let answer = 0;   // TODO: the number of different ORs over all stretches a[l..r]
process.stdout.write(answer + "\n");

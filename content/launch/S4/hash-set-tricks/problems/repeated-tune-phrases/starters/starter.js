const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]), L = Number(tok[1]);
const s = tok[2];
let answer = 0;
// TODO: count the different phrases of L notes that start at 2 or more places in s
process.stdout.write(answer + "\n");

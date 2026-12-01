const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(words[0]);
let families = 0, largest = 0;
// TODO: group the words words[1..n] into shift families
process.stdout.write(families + " " + largest + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const g = data[pos++], k = data[pos++];
const groups = [];
for (let t = 0; t < g; t++) groups.push([data[pos++], data[pos++]]);   // [reading, count]
let best = 0;
// TODO: remove exactly k readings so that the largest minus the smallest kept reading is as small as possible
process.stdout.write(best + "\n");

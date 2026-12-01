const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const power = data[1];
const a = data.slice(2, 2 + n);
let best = -1;
// TODO: the most points Arjun can have when he stops
process.stdout.write(best + "\n");

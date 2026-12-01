const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const s = data[0], p = data[1];
const r = Number(data[2]);
const e = data.slice(3, 3 + r).map(Number);   // e[t]: the position (1-based) erased by wipe t + 1
// TODO: print the largest k such that p can still be read after the first k wipes, or -1
process.stdout.write("0\n");

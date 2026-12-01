const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const d = data.slice(1, 1 + n);   // d[0..n-1], the change of each day
const found = [];   // each triplet as the line "x y z"
// TODO: put every different triplet x <= y <= z with x + y + z = 0 into found, in sorted order
process.stdout.write([String(found.length)].concat(found).join("\n") + "\n");

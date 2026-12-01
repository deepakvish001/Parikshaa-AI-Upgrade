const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const pts = [];   // [x, y] of each peg
for (let p = 0; p < n; p++) pts.push([data[1 + 2 * p], data[2 + 2 * p]]);
// TODO: count the plots: rectangles with sides along the axes, area > 0,
// and a peg at each of the 4 corners
process.stdout.write("0\n");

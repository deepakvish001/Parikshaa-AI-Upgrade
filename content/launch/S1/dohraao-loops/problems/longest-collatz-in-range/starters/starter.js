const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);   // a and b are already read

// yahan likho: for every x from a to b (both included), copy v = x and set steps = 0; while v is not 1, halve an even v or turn an odd v into 3 * v + 1, and add 1 to steps; keep the x with the most steps (on a tie keep the smaller x) and print x and its steps

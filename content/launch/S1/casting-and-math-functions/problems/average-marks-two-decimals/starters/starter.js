const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 3 marks are already read
const b = Number(data[1]);
const c = Number(data[2]);

// yahan likho: find the average of a, b and c and print it with exactly 2 decimals

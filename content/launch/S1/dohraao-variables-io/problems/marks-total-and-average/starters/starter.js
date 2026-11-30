const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m1 = Number(data[0]);   // the 5 subject marks are already read
const m2 = Number(data[1]);
const m3 = Number(data[2]);
const m4 = Number(data[3]);
const m5 = Number(data[4]);

// yahan likho: print the total on line 1, then the average total / 5 with exactly 2 decimals on line 2

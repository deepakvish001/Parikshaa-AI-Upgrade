const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const b = Number(data[0]);   // the balance and the amount (in paise) are already read (10^12 is exact in a Number)
const w = Number(data[1]);

// yahan likho: if w is at most b, print the new balance b - w; else print INSUFFICIENT

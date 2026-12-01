const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is already read; the values are Number(data[1]), ..., Number(data[n])

// yahan likho: take the value of day 1 as the best so far, then use a while loop over days 2 to n;
// keep the best value and the first day it appears, and print them as "best day"

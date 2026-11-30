const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d1 = Number(data[0]);   // the first day of the leave is already read
const d2 = Number(data[1]);   // the last day of the leave is already read

// yahan likho: count the days from d1 to d2 with a loop, both ends included
// (if d2 < d1, go up to 365 and then on from day 1); print the count

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);   // the reading and the 2 ends of the band are already read
const lo = Number(data[1]);
const hi = Number(data[2]);

// yahan likho: if lo <= x and x <= hi (2 comparisons joined by &&), print INSIDE; else print OUTSIDE

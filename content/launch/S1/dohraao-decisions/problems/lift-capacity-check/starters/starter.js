const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]), w = Number(data[1]);   // number of people and total weight are already read

// yahan likho: print OK if p <= 8 and w <= 680, otherwise print OVERLOAD

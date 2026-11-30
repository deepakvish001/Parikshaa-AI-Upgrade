const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is already read

// yahan likho: print the 2n - 1 rows of the diamond outline for n

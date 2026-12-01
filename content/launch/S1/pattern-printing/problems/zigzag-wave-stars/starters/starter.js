const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is already read

// yahan likho: print the 3 rows of the wave of n stars

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h = Number(data[0]);   // the house number is already read

// yahan likho: print the 6 lines of the house sign with h in it

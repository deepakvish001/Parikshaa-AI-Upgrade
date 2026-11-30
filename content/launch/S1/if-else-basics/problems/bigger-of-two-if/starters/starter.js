const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 2 day results are already read
const b = Number(data[1]);

// yahan likho: print the bigger of a and b using if (if they are equal, print that value)

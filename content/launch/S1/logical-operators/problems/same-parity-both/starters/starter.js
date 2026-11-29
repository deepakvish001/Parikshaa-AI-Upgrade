const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 2 card numbers are already read
const b = Number(data[1]);

// yahan likho: print SAME if a and b are both even or both odd, else print DIFFERENT

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 2 day results in rupees are already read
const b = Number(data[1]);

// yahan likho: print the smaller result and then the larger one, using Math.min and Math.max

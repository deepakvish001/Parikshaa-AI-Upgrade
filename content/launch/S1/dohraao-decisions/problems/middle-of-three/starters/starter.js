const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);   // the 3 results are already read

// yahan likho: print the number that is neither the largest nor the smallest

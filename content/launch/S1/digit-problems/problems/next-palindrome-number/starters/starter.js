const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the meter reading n is already read

// yahan likho: try m = n + 1, n + 2, ... and stop at the first m whose reverse (digit loop) equals m; print that m

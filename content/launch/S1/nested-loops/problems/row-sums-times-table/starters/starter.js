const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the size of the chart is already read

// yahan likho: for each row i = 1..n, set a 64-bit row sum to 0, add i * j for j = 1..n, then print the row sum on its own line

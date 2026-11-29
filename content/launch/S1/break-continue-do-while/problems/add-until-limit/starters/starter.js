const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const L = Number(data[0]);
const n = Number(data[1]);   // L and n are already read; the sizes are Number(data[2]), ..., Number(data[n + 1])

// yahan likho: count = 0, total = 0 (64-bit); for each video read x; if total + x > L, break; else add x to total and 1 to count; print count and total

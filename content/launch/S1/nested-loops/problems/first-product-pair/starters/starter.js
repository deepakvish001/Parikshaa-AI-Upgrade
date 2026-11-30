const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const t = Number(data[1]);   // the biggest side and the number of tiles are already read

// yahan likho: for a = 1..n and, inside, b = a..n, look for a * b == t; at the first hit save a and b, set a flag and break; after the inner loop, break the outer loop too if the flag is set; print a b, or NONE

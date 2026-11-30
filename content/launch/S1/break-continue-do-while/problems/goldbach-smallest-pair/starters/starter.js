const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of saplings is already read

// yahan likho: try p = 2, 3, ... up to n / 2 with q = n - p; test p with a flag (break at its first divisor, d * d <= p), continue if p is not prime, then test q the same way; break the outer loop when both are prime; print p and q

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the old gate code is already read

// yahan likho: try m = n + 1, n + 2, ...; for each m set isPrime = true, try d = 2, 3, ... while d * d <= m and break at the first divisor; break the outer loop at the first prime m; print m

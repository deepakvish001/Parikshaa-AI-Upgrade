const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the last house number is already read

// yahan likho: for every x from 2 to n, set a flag to true, try d = 2, 3, ... while d * d <= x and break at the first divisor; add 1 to a counter when the flag is still true; print the counter

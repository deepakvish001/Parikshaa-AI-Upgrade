const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = Number(data[0]);   // n is already read

// yahan likho: until n is 6174, build big (the 4 digits from 9 down to 0) and small (from 0 up to 9),
// keeping leading zeros, set n = big - small and count the steps; then print the count

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the quiz number is already read (BigInt: it can be 10^18)

// yahan likho: find the largest and the smallest digit of n with a while loop (n % 10n, n / 10n); think about where each one should start, and about n = 0; print both on one line

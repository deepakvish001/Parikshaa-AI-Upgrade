const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the bill number is already read (BigInt: it can be 10^18)

// yahan likho: add up only the even digits of n (0, 2, 4, 6, 8) with a while loop: n % 10n gives the last digit, n / 10n drops it; print the sum

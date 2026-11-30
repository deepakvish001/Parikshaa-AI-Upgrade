const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the bill number is already read (BigInt: it can be 10^18)

// yahan likho: add up the digits of n with a while loop (n % 10n gives the last digit, n / 10n drops it); print the sum

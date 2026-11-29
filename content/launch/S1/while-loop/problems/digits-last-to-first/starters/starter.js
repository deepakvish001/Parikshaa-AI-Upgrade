const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the parcel number n is already read; it can pass 2^53, so it is a BigInt: use 10n, and n % 10n, n / 10n

// yahan likho: print the digits of n from the last to the first, with 1 space between them (0 prints 0)

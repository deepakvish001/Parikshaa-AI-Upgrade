const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the ticket number is already read (BigInt: it can be 10^18)

// yahan likho: multiply all the digits of n with a while loop (n % 10n gives a digit, n / 10n drops it); start the product at 1n; print it

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the number for the board is already read (BigInt: it can be 10^18)

// yahan likho: count the digits of n with a while loop (n / 10n each round); remember that 0 has 1 digit; print the count

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// BigInt: n goes up to 10^18, above 2^53. Write 10n, 0n for BigInt numbers.
let n = BigInt(data[0]);   // n is already read

// yahan likho: while n has 2 or more digits (n >= 10n), replace n by the sum of its digits
// (an inner while loop) and count the round; then print the rounds and the final digit

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);   // the ticket number is already read; it can pass 2^53, so it is a BigInt (write 10n, 0n, ...)

// yahan likho: for each digit d from 0 to 9, take a fresh copy m = n and count how many digits of m equal d (a do-while loop, so that n = 0 has one digit); keep the digit with the biggest count, and on a tie keep the smaller digit; print the digit and its count

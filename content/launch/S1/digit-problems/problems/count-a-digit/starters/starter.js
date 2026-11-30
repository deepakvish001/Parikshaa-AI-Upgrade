const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);    // the number to print is already read (BigInt: it can be 10^18)
const d = Number(data[1]);  // the digit whose blocks we count is already read

// yahan likho: count how many digits of n are equal to d with a while loop (n % 10n, n / 10n); remember that 0 is written as one digit 0; print the count

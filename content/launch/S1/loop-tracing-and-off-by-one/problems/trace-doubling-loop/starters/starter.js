const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// BigInt: n goes up to 10^18, above 2^53. Write 1n, 2n for BigInt numbers.
const n = BigInt(data[0]);   // n is already read

// yahan likho: run the program from the statement (x = 1n, count = 0, the while loop),
// then print the final x and count with a space between them

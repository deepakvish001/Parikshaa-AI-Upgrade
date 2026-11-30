const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// BigInt: L goes up to 10^18, above 2^53. With BigInt, L / a rounds down, like in C++.
const a = BigInt(data[0]), L = BigInt(data[1]);   // a and L are already read

// yahan likho: start with k = 1 and p = a (p is a^k); with a while loop, find the smallest k with
// a^k > L; check p <= L / a before you multiply; then print k

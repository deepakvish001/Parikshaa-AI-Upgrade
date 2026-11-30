const text = require("fs").readFileSync(0, "utf8");   // the whole input as one string

// yahan likho: read T; for each test case read a and b, copy them into x and y, run Euclid's loop on the copies to get g = gcd(a, b), and print a / g * b in 64 bits on its own line (the answer can pass 2^53, so do the last multiply with BigInt)

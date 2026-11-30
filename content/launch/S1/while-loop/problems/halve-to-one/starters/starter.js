const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the number n is already read; it can pass 2^53, so it is a BigInt: write 1n, 2n, and n / 2n drops the half

// yahan likho: while n is bigger than 1, replace n by n / 2 and count the step; then print the count

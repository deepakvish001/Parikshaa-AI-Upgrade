const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number to check is already read

// yahan likho: add up the divisors of n with a loop while i * i <= n (add i and n / i, a square root only once), take n itself out, and print PERFECT if the sum equals n, else NOT PERFECT

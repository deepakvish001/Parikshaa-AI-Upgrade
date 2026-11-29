const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the lamp number is already read (BigInt: it can be 10^18)

// yahan likho: find the biggest power p of 2 with p <= n (start p = 1n, double while p <= n / 2n); then while p > 0n, write n / p with process.stdout.write, set n = n % p and p = p / 2n; end the line

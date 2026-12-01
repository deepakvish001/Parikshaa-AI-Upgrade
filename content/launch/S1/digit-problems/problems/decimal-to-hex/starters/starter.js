const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the number for the controller is already read (BigInt: it can be 10^18)

// yahan likho: find the biggest power p of 16n with p <= n; then each round print the digit n / p (10 to 15 as A to F), keep n % p and move p one place right (p / 16n); end the line

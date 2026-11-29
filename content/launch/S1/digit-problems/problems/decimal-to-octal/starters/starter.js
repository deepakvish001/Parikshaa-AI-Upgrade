const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the fish count is already read (BigInt: it can be 10^18)

// yahan likho: find the biggest power p of 8 with p <= n (start p = 1n, multiply by 8n while p <= n / 8n); then while p > 0n, write n / p with process.stdout.write, set n = n % p and p = p / 8n; end the line

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the serial number is already read (BigInt: it can be 10^18)

// yahan likho: take the digits from the right with n % 10n and n / 10n; skip every 0; put each other digit at its place value (1, 10, 100, ...); print the new number

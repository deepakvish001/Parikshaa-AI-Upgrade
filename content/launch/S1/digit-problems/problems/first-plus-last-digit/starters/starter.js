const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the ticket number is already read (BigInt: it can be 10^18)

// yahan likho: take the last digit with n % 10n; then divide n by 10 while it still has 2 or more digits, so the first digit is left; print first + last

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the shop number is already read (BigInt: it can be 10^18)

// yahan likho: count the even digits and the odd digits of n with a while loop (n % 10n, n / 10n; 0 is even; n = 0n has one digit); print "even odd"

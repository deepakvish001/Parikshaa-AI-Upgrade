const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // the parcel number is already read (BigInt: it can be 10^18)

// yahan likho: build the reverse of n as a number with a while loop (rev = rev * 10n + n % 10n, rev starts at 0n); print it

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);   // the change in balance is already read, as a BigInt (compare with 0n)

// yahan likho: if n > 0 print POSITIVE, else if n < 0 print NEGATIVE, else print ZERO

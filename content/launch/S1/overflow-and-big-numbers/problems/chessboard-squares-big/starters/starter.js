const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);   // the board side is already read (BigInt: the product passes 2^53 - 1)

// yahan likho: print n * (n + 1) * (2n + 1) / 6, dividing only at the end

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);   // the number of people is already read (BigInt: n * (n - 1) passes 2^53 - 1)

// yahan likho: print n * (n - 1) / 2, dividing only at the end

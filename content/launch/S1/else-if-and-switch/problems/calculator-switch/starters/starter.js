const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]), op = data[1], b = BigInt(data[2]);   // already read; BigInt, since a * b can pass 2^53

// yahan likho: switch on op; for / and %, print ERROR when b is 0; otherwise print the result

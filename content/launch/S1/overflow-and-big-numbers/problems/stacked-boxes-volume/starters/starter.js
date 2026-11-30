const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const l = BigInt(data[0]);   // the 3 sides are already read, as BigInt (the volume can pass 2^53 - 1)
const w = BigInt(data[1]);
const h = BigInt(data[2]);

// yahan likho: print l * w * h

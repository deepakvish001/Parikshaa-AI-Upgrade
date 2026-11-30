const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]);   // the grams of sugar and the size of one packet are already read as BigInt (a can pass 2^53 - 1)
const k = BigInt(data[1]);

// yahan likho: if k divides a exactly (nothing left over), print YES, else print NO

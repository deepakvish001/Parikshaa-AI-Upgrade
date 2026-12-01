const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = BigInt(data[0]);   // the 2 lots are already read: a rupees for b grams, c rupees for d grams
const b = BigInt(data[1]);   // BigInt, because a * d can pass 2^53
const c = BigInt(data[2]);
const d = BigInt(data[3]);

// yahan likho: compare a * d with c * b and print FIRST, SECOND or EQUAL

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [x1, y1, x2, y2, x3, y3, x4, y4] = data.slice(0, 8).map(Number);
// both rooms are already read: (x1, y1)-(x2, y2) and (x3, y3)-(x4, y4)

// yahan likho: print the area of the part where the 2 rooms overlap (0 if they only touch or do not meet); it can be up to 4 x 10^18
// (in JavaScript the area can pass 2^53, so multiply as BigInt: BigInt(w) * BigInt(h))

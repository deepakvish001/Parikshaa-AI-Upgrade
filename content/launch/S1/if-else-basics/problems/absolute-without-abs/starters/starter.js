const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let x = Number(data[0]);   // the offset reading is already read

// yahan likho: if x is negative, change its sign with an if; then print x (do not use Math.abs)

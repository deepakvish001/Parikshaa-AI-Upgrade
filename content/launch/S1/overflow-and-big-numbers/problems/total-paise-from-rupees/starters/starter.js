const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);   // the amount in rupees is already read (the answer stays below 2^53 - 1)

// yahan likho: turn rupees into paise and print it

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the time a and the slot length b are already read
const b = Number(data[1]);

// yahan likho: find the real floor of a / b (round down, even for negative a) and print it

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 2 class totals are already read
const b = Number(data[1]);

// yahan likho: add a and b, then print Total: and the sum

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 2 numbers typed on the checker are already read
const b = Number(data[1]);

// yahan likho: print YES if b is not 0 and b divides a (check b != 0 first), else print NO

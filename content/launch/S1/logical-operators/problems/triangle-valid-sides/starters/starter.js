const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 3 pole lengths are already read
const b = Number(data[1]);
const c = Number(data[2]);

// yahan likho: print YES if a + b > c, a + c > b and b + c > a are all true, else print NO

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 3 stall results are already read
const b = Number(data[1]);
const c = Number(data[2]);

// yahan likho: keep a running best (start with a, then check b, then c) using only if, and print it

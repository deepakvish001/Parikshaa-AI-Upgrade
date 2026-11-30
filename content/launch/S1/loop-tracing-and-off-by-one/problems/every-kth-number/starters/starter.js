const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of saplings in the row is already read
const k = Number(data[1]);   // the step k is already read

// yahan likho: a loop over k, 2k, 3k, ... up to n (n included); print them on one line, 1 space apart

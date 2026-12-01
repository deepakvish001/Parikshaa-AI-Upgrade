const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the last house number is already read

// yahan likho: a while loop over 2, 4, 6, ... up to n; print them on one line with single spaces (empty line if none)

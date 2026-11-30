const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of steps is already read

// yahan likho: print n rows; row i has i signs # with no spaces, starting at the left edge

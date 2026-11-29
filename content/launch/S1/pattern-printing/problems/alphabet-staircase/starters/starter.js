const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of rows is already read

// yahan likho: print n rows; row i has the first i capital letters A, B, C, ... with no spaces (letter number j is 'A' + j - 1)

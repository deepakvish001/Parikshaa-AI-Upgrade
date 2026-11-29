const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of rows is already read

// yahan likho: for each row i (1 to n), print n - i spaces, then the digits 1, 2, ..., i, then i - 1, ..., 1, with no spaces between them

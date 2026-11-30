const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of rows is already read

// yahan likho: for each row i and place j, print 1 if i + j is even, else 0, with 1 space between 2 digits

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of rows is already read
const m = Number(data[1]);   // the number of columns is already read

// yahan likho: for each row i from 1 to n, run an inner loop over the columns j from 1 to m and print i * j, with a single space between 2 numbers; end each row with a newline

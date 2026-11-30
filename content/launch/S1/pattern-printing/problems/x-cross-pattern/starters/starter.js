const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the size n (odd) is already read

// yahan likho: for each row i, go along the columns j and print a star where (i, j) is on a diagonal, else a space; stop at the last star of the row

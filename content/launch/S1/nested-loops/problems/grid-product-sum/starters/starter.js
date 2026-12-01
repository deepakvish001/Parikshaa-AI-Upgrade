const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const m = Number(data[1]);   // the rows and the chairs in each row are already read

// yahan likho: add i * j for every row i = 1..n and every place j = 1..m (inner loop up to m); keep the total in a 64-bit variable and print it

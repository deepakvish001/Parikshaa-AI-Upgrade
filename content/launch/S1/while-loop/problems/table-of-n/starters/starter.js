const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of the table is already read

// yahan likho: a while loop with i from 1 to 10; print each line as n x i = n*i

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of days is already read; the counts are data[1] to data[n]

// yahan likho: read the n counts one by one in a loop; keep the previous count, the length of the current rising run and the best length; print the best length

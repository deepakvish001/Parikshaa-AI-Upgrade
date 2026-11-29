const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of levels is already read

// yahan likho: a while loop that adds 1 + 2 + ... + n into a total; print the total

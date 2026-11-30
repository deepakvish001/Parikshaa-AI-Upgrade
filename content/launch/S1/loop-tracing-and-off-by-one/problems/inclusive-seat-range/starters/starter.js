const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const f = Number(data[0]);   // the first seat number is already read
const l = Number(data[1]);   // the last seat number is already read

// yahan likho: a for loop over the seats f to l (both included); print the count and the sum

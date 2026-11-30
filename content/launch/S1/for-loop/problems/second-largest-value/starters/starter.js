const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of readings is already read; the readings are data[1] to data[n]

// yahan likho: read the n readings one by one in a loop; keep the largest and the second largest different value; print the second one, or NONE if there is none

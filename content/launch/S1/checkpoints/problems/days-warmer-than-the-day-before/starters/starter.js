const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// yahan likho: the temperatures are data[1] to data[n]; print the number of warmer days

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const u = Number(data[0]);   // water used this month, in kilolitres, is already read

// yahan likho: print LOW, MEDIUM, HIGH or VERY HIGH for the use u

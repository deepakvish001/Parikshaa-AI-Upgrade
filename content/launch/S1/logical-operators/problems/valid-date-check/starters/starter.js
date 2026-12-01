const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]), m = Number(data[1]), y = Number(data[2]);   // day, month and year are already read

// yahan likho: check the month, the days in that month and the leap year rule; print VALID or INVALID

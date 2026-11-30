const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const y = Number(data[0]);   // the year is already read

// yahan likho: if (y % 4 == 0 && y % 100 != 0) || y % 400 == 0, print LEAP; else print NOT LEAP

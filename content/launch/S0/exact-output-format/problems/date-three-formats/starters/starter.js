const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);   // the day is already read
const m = Number(data[1]);   // the month is already read
const y = Number(data[2]);   // the year is already read

// yahan likho: print the date in 3 styles, one per line

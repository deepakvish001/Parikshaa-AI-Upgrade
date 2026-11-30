const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);   // the number of days is already read

// yahan likho: find the full weeks and the days left, then print them on one line

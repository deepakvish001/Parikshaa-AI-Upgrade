const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);   // the day number and the holiday flag are already read
const h = Number(data[1]);

// yahan likho: if d is 6 or d is 7 or h is 1, print OFF; else print WORK

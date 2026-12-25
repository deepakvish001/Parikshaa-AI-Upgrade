const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h = Number(data[0]);   // the hours is already read
const m = Number(data[1]);   // the minutes is already read

// yahan likho: print the Rain line

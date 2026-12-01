const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const start = Number(data[0]);   // the start reading is already read
const end = Number(data[1]);     // the end reading is already read

// yahan likho: print the 2 lines Start: ... and End: ...

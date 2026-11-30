const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = parseInt(data[0], 10);   // the roll number is already read

// yahan likho: print the attendance line for roll number r

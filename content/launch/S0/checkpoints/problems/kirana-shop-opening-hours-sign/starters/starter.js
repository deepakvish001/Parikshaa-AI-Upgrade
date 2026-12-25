const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const open_at = Number(data[0]);   // the opening hour is already read
const close_at = Number(data[1]);   // the closing hour is already read

// yahan likho: print the 2 lines of the sign

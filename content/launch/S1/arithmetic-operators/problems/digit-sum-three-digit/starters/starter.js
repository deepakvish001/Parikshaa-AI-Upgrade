const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the milestone number is already read

// yahan likho: take out the hundreds, tens and ones digits with / and %, then print their sum

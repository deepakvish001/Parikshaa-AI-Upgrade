const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the 5-digit serial number is already read

// yahan likho: print the sum of the 5 digits, then the number with its digits reversed as exactly 5 characters

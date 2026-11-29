const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the token number is already read

// yahan likho: split n into its 4 digits, then print the digit sum and the reversed number

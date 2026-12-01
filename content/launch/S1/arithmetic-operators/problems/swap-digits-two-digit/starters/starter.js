const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the route number is already read

// yahan likho: swap the 2 digits of n and print the new number

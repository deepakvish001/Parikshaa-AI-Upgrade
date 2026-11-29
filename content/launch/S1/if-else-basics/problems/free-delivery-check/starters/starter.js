const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);   // the order amount in rupees is already read

// yahan likho: if x is 499 or more print FREE and then x; otherwise print FEE 40 and then x + 40

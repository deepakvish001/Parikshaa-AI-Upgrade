const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the amount in rupees is already read

// yahan likho: find the amount rounded to the nearest 100, with 50 going up, using whole numbers only, and print it

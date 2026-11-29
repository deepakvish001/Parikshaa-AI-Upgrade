const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of mangoes and the mangoes per box are already read
const k = Number(data[1]);

// yahan likho: find how many boxes are needed, ceil(n / k), using whole numbers only, and print it

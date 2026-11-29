const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = Number(data[0]);   // cups sold, price per cup and cash at the start are already read
const p = Number(data[1]);
const s = Number(data[2]);

// yahan likho: work out the day's sales and the cash at the end, and print both on one line

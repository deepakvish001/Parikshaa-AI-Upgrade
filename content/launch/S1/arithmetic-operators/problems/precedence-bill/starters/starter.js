const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);   // the price, the quantity and the discount are already read
const q = Number(data[1]);
const d = Number(data[2]);

// yahan likho: find the full price, the discount (multiply first, then divide by 100) and print the amount to pay

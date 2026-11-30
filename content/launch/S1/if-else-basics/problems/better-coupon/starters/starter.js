const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);   // the price, coupon A's rupees off and coupon B's percent off are already read
const x = Number(data[1]);
const y = Number(data[2]);

// yahan likho: find both final prices, then print the better coupon (A on a tie) and its price on the next line

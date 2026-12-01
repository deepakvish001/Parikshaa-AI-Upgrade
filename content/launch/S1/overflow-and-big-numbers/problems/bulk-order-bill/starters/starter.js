const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);   // price, quantity and discount percent are already read
const q = Number(data[1]);
const d = Number(data[2]);

// yahan likho: bill = p * q, discount = bill * d / 100 (rounded down), print bill - discount

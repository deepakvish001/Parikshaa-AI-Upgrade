const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const b = Number(data[0]);   // the balance, the number of recharges and the amount per recharge are already read
const k = Number(data[1]);
const r = Number(data[2]);

// yahan likho: print the new balance b + k * r (it can pass 2^31 - 1, so work it out in 64-bit)

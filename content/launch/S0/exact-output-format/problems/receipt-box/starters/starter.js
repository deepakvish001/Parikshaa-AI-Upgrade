const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const item = data[0];        // the item name is already read
const p = Number(data[1]);   // the price is already read

// yahan likho: print the 6 lines of the receipt

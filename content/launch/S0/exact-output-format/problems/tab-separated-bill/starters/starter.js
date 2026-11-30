const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const item = data[0];            // the item name is already read
const qty = Number(data[1]);     // the quantity is already read
const price = Number(data[2]);   // the price is already read

// yahan likho: print the header line and the row, with tabs between the columns

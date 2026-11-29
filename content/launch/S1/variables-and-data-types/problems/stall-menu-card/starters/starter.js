const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const item = data[0];            // the dish name is already read
const price = Number(data[1]);   // the price is already read
const kind = data[2];            // the type letter, V or N, is already read

// yahan likho: print the card, like Samosa | Rs 15 | V

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];           // the customer's name is already read
const cups = Number(data[1]);   // the number of cups is already read

// yahan likho: print the 3 lines of the slip for name and cups

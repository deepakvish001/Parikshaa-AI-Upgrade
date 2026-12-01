const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const train = data[0];             // the train's name is already read
const p = parseInt(data[1], 10);   // the platform number is already read

// yahan likho: print the board line for train and p

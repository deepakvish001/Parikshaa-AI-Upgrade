const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let striker = Number(data[0]);      // the 2 player IDs are already read
let nonStriker = Number(data[1]);

// yahan likho: print the 2 ends, swap them with temp, print, swap again, print

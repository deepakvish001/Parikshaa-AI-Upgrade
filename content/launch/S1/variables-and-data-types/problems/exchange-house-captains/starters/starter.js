const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let red = data[0];    // the Red house captain is already read
let blue = data[1];   // the Blue house captain is already read

// yahan likho: swap red and blue using temp, then print the 2 lines

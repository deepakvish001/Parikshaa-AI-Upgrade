const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];   // the captain's name is already read

// yahan likho: print name, then  said "We will win"  with real double quotes

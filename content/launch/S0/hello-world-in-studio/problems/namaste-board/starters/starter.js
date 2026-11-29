const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];   // the visitor's name is already read

// yahan likho: print the greeting for name

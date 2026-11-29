const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];          // the name is already read
const age = Number(data[1]);   // the age is already read

// yahan likho: print the 2 lines of the banner for name and age

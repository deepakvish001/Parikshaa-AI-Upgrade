const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const age = Number(data[0]);   // the age in years is already read

// yahan likho: if age is 18 or more print Can vote, otherwise print Cannot vote yet

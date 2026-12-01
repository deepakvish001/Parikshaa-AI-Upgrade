const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const x = Number(data[0]);   // the yearly income in rupees is already read

// yahan likho: use an else-if ladder from the top slab down, then print the total tax

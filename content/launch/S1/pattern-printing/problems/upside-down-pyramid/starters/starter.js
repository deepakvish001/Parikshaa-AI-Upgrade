const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of rows is already read

// yahan likho: print the n rows of the funnel; first work out how many spaces and how many stars row i needs

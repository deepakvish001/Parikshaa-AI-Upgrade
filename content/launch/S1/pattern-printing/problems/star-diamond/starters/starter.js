const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the half-height n is already read

// yahan likho: print the top half (n rows), then the bottom half (n - 1 rows); work out the spaces and stars of each row

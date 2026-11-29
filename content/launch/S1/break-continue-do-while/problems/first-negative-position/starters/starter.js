const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is already read; the results are Number(data[1]), ..., Number(data[n])

// yahan likho: pos = -1; loop day = 1 to n and read x; at the first x < 0 save pos = day and break; after the loop print pos

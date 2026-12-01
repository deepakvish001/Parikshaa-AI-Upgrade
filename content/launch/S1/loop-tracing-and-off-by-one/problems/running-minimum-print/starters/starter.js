const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is already read; the scores are Number(data[1]), ..., Number(data[n])

// yahan likho: a for loop over i = 1 to n; read score i, keep the smallest score so far,
// and print it on its own line after every score

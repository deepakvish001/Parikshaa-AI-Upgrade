const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // how many moves Anbu makes, already read

// yahan likho: with a for loop over i = 1..n add sign * i to a total, flipping the sign (1, -1, 1, ...) every round; print the total

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the last number on the board, n, is already read

// yahan likho: for each i from 1 to n, take a copy of i and add up its binary digits with % 2 and / 2; print the total number of 1s

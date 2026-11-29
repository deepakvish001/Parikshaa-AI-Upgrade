const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // first stone
const d = Number(data[1]);   // step between stones
const c = Number(data[2]);   // number of stones

// yahan likho: with a for loop of c rounds, print the c positions a, a + d, a + 2d, ... on one line, separated by single spaces

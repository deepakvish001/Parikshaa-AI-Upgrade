const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number to check is already read

// yahan likho: work on a copy of n; for each digit d (with % 10 and Math.floor(t / 10)) make d! with a small loop (remember 0! = 1) and add it to a total; print YES if the total equals n, else NO

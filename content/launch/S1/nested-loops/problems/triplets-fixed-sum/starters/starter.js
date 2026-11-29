const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = Number(data[1]);   // the heaviest crate and the wanted total are already read

// yahan likho: for a = 1..n and, inside, b = a + 1..n, work out c = s - a - b; count the pair when b < c and c <= n; print the count

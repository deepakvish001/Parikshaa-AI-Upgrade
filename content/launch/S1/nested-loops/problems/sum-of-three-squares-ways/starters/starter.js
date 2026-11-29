const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of tiles is already read

// yahan likho: loop a from 0 while a * a <= n, and inside it b from a while a * a + b * b <= n; let rest = n - a * a - b * b, take c = the whole square root of rest (fix it with small while loops), and count the way when c * c == rest and c >= b; print the count

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number on the board is already read

// yahan likho: try d = 2, 3, 4, ... while d * d <= n; at the first d that divides n, keep it and break; if no d divides n, the answer is n itself; print the answer

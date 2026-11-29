const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of rows is already read

// yahan likho: for each row r (0 to n - 1), start with v = 1 and print it; then for k from 0 to r - 1 set v = v * (r - k) / (k + 1) (multiply first, 64-bit) and print a space and v

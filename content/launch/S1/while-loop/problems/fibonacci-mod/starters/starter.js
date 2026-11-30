const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
const n = Number(data[0]);   // n is already read

// yahan likho: keep a = F(i) and b = F(i + 1), starting at i = 0; while i < n, move both one step on
// (taking % MOD); then print a

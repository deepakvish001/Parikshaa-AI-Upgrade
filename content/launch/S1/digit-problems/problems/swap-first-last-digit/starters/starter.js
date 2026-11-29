const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = Number(data[0]);   // the bill number is already read (a Number is exact here: the answer stays below 2^53)

// yahan likho: count the digits k of n; make p = 10^(k-1); take first = Math.floor(n / p), last = n % 10 and the middle Math.floor((n % p) / 10); print last * p + middle * 10 + first (a 1-digit n stays the same)

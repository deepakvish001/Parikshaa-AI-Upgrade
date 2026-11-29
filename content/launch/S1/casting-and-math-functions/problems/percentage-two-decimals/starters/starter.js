const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const o = Number(data[0]);   // the marks obtained and the total marks are already read
const t = Number(data[1]);

// yahan likho: find the percentage o * 100 / t as a decimal and print it with exactly 2 decimals

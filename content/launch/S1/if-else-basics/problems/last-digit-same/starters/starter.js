const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the 2 amounts are already read (a minus sign means a loss)
const b = Number(data[1]);

// yahan likho: take the last digit of each number with Math.abs(x) % 10; if the 2 digits are equal print SAME, else print DIFFERENT

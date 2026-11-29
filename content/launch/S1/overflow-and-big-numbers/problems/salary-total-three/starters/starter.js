const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const salem = Number(data[0]);   // the 3 salary bills are already read (the total is at most 6 * 10^9: a Number holds it exactly)
const hosur = Number(data[1]);
const trichy = Number(data[2]);

// yahan likho: add the 3 bills, then print the total

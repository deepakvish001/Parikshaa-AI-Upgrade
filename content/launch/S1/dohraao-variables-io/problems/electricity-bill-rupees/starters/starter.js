const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);   // the 2 meter readings and the rate in paise are already read (all stay below 2^53 - 1)
const c = Number(data[1]);
const q = Number(data[2]);

// yahan likho: find the total paise and print the bill as rupees, a dot and exactly 2 digits of paise

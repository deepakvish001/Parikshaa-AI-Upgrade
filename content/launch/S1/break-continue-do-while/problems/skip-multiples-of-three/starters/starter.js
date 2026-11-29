const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of chairs is already read

// yahan likho: loop i = 1 to n; if i is a multiple of 3, continue; else print i, with one space between two numbers; end the line after the loop

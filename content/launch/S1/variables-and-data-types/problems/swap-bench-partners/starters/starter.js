const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let bench1 = Number(data[0]);
let bench2 = Number(data[1]);   // the two roll numbers are already read

// yahan likho: swap bench1 and bench2 with a temp variable, then print bench1 bench2

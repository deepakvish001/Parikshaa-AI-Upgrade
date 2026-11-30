const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let seat1 = Number(data[0]);
let seat2 = Number(data[1]);
let seat3 = Number(data[2]);   // the 3 badge numbers are already read

// yahan likho: move everyone one seat left with one temp variable, then print seat1 seat2 seat3

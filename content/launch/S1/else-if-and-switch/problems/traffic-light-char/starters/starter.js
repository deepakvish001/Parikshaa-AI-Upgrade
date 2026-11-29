const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = data[0];   // the signal letter is already read (a string of length 1)

// yahan likho: a switch on c: case "R" STOP, case "Y" WAIT, case "G" GO, each with break; default INVALID (small letters too)

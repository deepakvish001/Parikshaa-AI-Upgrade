const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let a = Number(data[0]);
let b = Number(data[1]);
let c = Number(data[2]);
let d = Number(data[3]);   // the 4 coaches are already read

// yahan likho: swap a with d and b with c using temp, then print a b c d

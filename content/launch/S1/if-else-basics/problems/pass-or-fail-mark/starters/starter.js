const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);   // the mark out of 100 is already read

// yahan likho: if m is 33 or more print PASS, otherwise print FAIL

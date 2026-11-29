const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);   // the mobile number is already read
const name = data[1];        // the parent's name is already read

// yahan likho: print Call <name> at <m>

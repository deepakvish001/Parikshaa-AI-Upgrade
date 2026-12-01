const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const C = Number(data[0]);   // the capacity, the inflow and the outflow are already read
const a = Number(data[1]);
const b = Number(data[2]);

// yahan likho: print the whole minutes to fill the tank, then that time as h:mm (mm with 2 digits)

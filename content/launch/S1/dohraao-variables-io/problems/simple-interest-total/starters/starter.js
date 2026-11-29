const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const P = Number(data[0]);   // the loan, the rate and the years are already read
const r = Number(data[1]);
const t = Number(data[2]);

// yahan likho: print the simple interest P * r * t / 100 (whole rupees, cut down), then the total P + interest

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const z = data[0];
const g = Number(data[1]);   // zone letter and parcel weight in grams are already read

// yahan likho: pick the base charge with a switch on z, add 10 for every started 500 g above 500 g, or print INVALID

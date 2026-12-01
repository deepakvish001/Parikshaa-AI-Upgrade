const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const population = Number(data[0]);   // the population is already read

// yahan likho: print "Population: " and then the population

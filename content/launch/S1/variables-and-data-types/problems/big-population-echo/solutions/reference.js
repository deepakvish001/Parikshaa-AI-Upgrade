const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const population = Number(data[0]);   // at most 10^12, far below 2^53, so Number is exact
const line = "Population: " + population;
console.log(line);

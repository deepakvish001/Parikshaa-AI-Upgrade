const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);   // the 3 sides are already read

// yahan likho: first check that the sides make a triangle, then use an else-if ladder to print INVALID, EQUILATERAL, ISOSCELES or SCALENE

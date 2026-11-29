const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]), c = Number(data[2]);   // a, b and c are already read

// yahan likho: find the discriminant b*b - 4*a*c, then use an else-if ladder to print TWO, ONE or NONE

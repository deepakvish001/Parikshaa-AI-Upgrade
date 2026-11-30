const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);   // the radius of the wall is already read

// yahan likho: loop x from -r to r, and inside it y from -r to r; count the point when x * x + y * y <= r * r; print the count

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);   // the faces of the first die are already read
const b = Number(data[1]);   // the faces of the second die are already read
const s = Number(data[2]);   // the target total is already read

// yahan likho: count the pairs with 2 loops: x from 1 to a (the first die) and, for each x, y from 1 to b (the second die); add 1 when x + y == s; print the count

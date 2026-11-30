const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const s = Number(data[0]);   // the toffees and the children are already read
const k = Number(data[1]);

// yahan likho: find each child's share and the toffees left, then print them with a space between

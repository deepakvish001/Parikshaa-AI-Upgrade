const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of days is already read; the prices are data[1] to data[n]

// yahan likho: read the n prices one by one in a loop; keep the lowest price so far and the best profit so far (selling today, buying on an earlier day); print the best profit, or 0

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of layers is already read

// yahan likho: use a for loop over i = 1 to n and add i * i to a total that starts at 0n (a BigInt,
// because the answer can pass 2^53); print the total

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [n, k, s, e] = data.slice(0, 4).map(Number);   // n stations, k stations per zone, the start s and the end e are already read

// yahan likho: print the fare: 0 if s == e, else 10 + 15 for every zone boundary crossed (it can pass 2^31 - 1)

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [s, d, t] = data.slice(0, 3).map(Number);   // the money now s, the daily saving d and the target t are already read

// yahan likho: count the days: while the money is below t, add d and count 1 day; then print the count (0 if s already reaches t)

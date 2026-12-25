const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [w, low, high, rain] = data.map(Number);
console.log(w >= low && w <= high && rain === 0 ? "YES" : "NO");

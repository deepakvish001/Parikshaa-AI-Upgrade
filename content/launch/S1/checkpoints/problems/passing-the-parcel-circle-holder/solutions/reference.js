const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [n, s, k] = data.map(Number);
console.log((s - 1 + k) % n + 1);

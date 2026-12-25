const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [m, s, p, c] = data.map(Number);
console.log(String((s * p - c) * m));

const [d, p] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(Math.min(p, Math.max(0, d - 7) * 3));

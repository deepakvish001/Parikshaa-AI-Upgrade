const [n, p] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log((n - Math.floor(n / 4)) * p);

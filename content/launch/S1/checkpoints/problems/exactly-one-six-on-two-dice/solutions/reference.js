const [a, b] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log((a === 6) !== (b === 6) || a + b === 7 ? "STAR" : "NO");

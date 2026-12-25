const [a, b] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const value = Number(a) * Number(b);
console.log(Number.isFinite(value) ? BigInt(value).toString() : "0");

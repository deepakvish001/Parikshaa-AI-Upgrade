const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const item = data[0];
const p = Number(data[1]);
console.log(item + ": Rs. " + p + "/-");

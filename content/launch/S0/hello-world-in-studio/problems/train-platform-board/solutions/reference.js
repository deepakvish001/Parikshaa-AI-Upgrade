const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const train = data[0];
const p = parseInt(data[1], 10);
console.log(train + " Express arrives on platform " + p + ".");

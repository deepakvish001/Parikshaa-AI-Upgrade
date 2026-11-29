const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);
const m = Number(data[1]);
const y = Number(data[2]);
console.log(d + "/" + m + "/" + y);
console.log(d + "-" + m + "-" + y);
console.log(d + "." + m + "." + y);

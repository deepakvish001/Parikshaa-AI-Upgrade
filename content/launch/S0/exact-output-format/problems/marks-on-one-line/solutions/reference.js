const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const hindi = Number(data[0]);
const science = Number(data[1]);
const maths = Number(data[2]);
console.log(hindi + " " + science + " " + maths);

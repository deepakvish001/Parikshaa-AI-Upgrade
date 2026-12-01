const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const l = Number(data[0]);
const w = Number(data[1]);
const area = l * w;
const perimeter = 2 * (l + w);
console.log(area + " " + perimeter);

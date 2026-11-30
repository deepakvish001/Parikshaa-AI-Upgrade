const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const g = Number(data[0]);
const lite = g > 10 ? 199 + 20 * (g - 10) : 199;
const plus = g > 25 ? 299 + 15 * (g - 25) : 299;
const full = 499;
let name = "LITE";
let cost = lite;
if (plus < cost) {
    name = "PLUS";
    cost = plus;
}
if (full < cost) {
    name = "MAX";
    cost = full;
}
console.log(name + " " + cost);

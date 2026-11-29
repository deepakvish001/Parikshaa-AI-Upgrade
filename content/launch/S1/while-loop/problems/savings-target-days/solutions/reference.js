const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [s, d, t] = data.slice(0, 3).map(Number);
let money = s;
let days = 0;
while (money < t) {
    money += d;
    days++;
}
console.log(days);

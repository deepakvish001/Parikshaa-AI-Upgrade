const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]), y = Number(data[1]);
const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
let days = 0;
switch (m) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        days = 31;
        break;
    case 4: case 6: case 9: case 11:
        days = 30;
        break;
    case 2:
        days = leap ? 29 : 28;
        break;
}
console.log(days);

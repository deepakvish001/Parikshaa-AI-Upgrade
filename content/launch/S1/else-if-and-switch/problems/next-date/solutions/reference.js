const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let d = Number(data[0]), m = Number(data[1]), y = Number(data[2]);
const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
let maxDay = 0;
switch (m) {
    case 1: case 3: case 5: case 7: case 8: case 10: case 12:
        maxDay = 31;
        break;
    case 4: case 6: case 9: case 11:
        maxDay = 30;
        break;
    case 2:
        maxDay = leap ? 29 : 28;
        break;
}
if (d < maxDay) {
    d = d + 1;
} else {
    d = 1;
    if (m === 12) {
        m = 1;
        y = y + 1;
    } else {
        m = m + 1;
    }
}
console.log(d + " " + m + " " + y);

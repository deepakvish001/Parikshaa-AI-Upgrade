const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let pos = -1;
for (let day = 1; day <= n; day++) {
    const x = Number(data[day]);
    if (x < 0) {
        pos = day;
        break;
    }
}
console.log(pos);

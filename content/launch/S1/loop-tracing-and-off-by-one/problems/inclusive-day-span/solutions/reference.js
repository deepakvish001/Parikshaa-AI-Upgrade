const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d1 = Number(data[0]);
const d2 = Number(data[1]);
let count = 0;
if (d2 >= d1) {
    for (let d = d1; d <= d2; d++) {        // both ends included
        count++;
    }
} else {
    for (let d = d1; d <= 365; d++) {       // d1 up to the last day of the year
        count++;
    }
    for (let d = 1; d <= d2; d++) {         // then day 1 up to d2
        count++;
    }
}
console.log(count);

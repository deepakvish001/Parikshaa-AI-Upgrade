const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // the number of students is already read

// this runs, but gives a Wrong Answer: there are 2 bugs, find and fix both
let total = 0;
for (let i = 1; i < n; i++) {
    total += Number(data[i]);
}
const average = Math.floor(total / n);
console.log(average.toFixed(2));

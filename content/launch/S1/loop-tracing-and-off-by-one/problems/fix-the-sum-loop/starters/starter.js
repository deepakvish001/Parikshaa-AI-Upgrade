const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);   // n is already read

// this runs, but gives a Wrong Answer: the loop has an off-by-one bug. Find it and fix it.
let total = 0;
for (let i = 1; i < n; i++) {
    total += i;
}
console.log(String(total));

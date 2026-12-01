const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h1 = Number(data[0]), m1 = Number(data[1]), h2 = Number(data[2]), m2 = Number(data[3]);
const start = h1 * 60 + m1;
let end = h2 * 60 + m2;
if (end <= start) {
    end = end + 1440;
}
console.log(end - start);

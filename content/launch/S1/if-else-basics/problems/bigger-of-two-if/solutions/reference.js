const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]);
const b = Number(data[1]);
let bigger = a;              // start with a guess
if (b > bigger) {
    bigger = b;
}
console.log(String(bigger));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let have = Number(data[0]);
const need = Number(data[1]);
let day = 0;
while (have < need) {
  day++;
  have += day;
}
console.log(day);

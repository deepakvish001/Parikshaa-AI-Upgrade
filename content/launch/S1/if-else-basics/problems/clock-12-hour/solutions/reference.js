const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h = Number(data[0]);
const m = Number(data[1]);
let h12 = h % 12;
if (h12 === 0) {
    h12 = 12;
}
let part = "PM";
if (h < 12) {
    part = "AM";
}
let hh = String(h12);
if (h12 < 10) {
    hh = "0" + hh;
}
let mm = String(m);
if (m < 10) {
    mm = "0" + mm;
}
console.log(hh + ":" + mm + " " + part);

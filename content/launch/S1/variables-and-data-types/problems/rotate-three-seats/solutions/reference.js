const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let seat1 = Number(data[0]);
let seat2 = Number(data[1]);
let seat3 = Number(data[2]);
const temp = seat1;
seat1 = seat2;
seat2 = seat3;
seat3 = temp;
console.log(seat1 + " " + seat2 + " " + seat3);

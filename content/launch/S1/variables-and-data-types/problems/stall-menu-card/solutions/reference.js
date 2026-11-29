const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const item = data[0];
const price = Number(data[1]);
const kind = data[2];
const card = item + " | Rs " + price + " | " + kind;
console.log(card);

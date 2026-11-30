const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const item = data[0];
const qty = Number(data[1]);
const price = Number(data[2]);
console.log("Item\tQty\tPrice");
console.log(item + "\t" + qty + "\t" + price);

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const phone = Number(data[0]);   // at most 9999999999, far below 2^53, so Number is exact
const pin = Number(data[1]);
console.log("Phone: " + phone);
console.log("PIN: " + pin);

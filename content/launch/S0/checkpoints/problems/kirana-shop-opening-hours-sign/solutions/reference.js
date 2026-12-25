const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const open_at = Number(data[0]);   // the opening hour is already read
const close_at = Number(data[1]);   // the closing hour is already read

console.log("Open: " + open_at + ":00 to " + close_at + ":00");
const hours = close_at - open_at;
console.log("Hours: " + hours);

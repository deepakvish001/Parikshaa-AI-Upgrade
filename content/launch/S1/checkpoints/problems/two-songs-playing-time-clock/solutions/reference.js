const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const total = Number(data[0]) + Number(data[1]);
console.log(Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0"));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const benches = Math.floor((n + 3 - 1) / 3);
const rooms = Math.floor((benches + 20 - 1) / 20);
console.log(benches);
console.log(rooms);

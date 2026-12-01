const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // requested rooms
let moves = 0;
// TODO: the fewest pushes so that no 2 students share a room
process.stdout.write(moves + "\n");

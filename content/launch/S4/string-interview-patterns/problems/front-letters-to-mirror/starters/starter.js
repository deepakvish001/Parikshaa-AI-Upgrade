const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];   // the boat name: n lowercase letters
// TODO: find the fewest letters to add in front, and the new name
const k = 0, name = "";
process.stdout.write(k + "\n" + name + "\n");

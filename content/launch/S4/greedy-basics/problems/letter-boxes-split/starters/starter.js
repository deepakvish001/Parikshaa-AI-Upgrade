const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
const sizes = [];
// TODO: find the box sizes, from left to right
process.stdout.write(sizes.length + "\n" + sizes.join(" ") + "\n");

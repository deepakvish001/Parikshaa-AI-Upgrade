const lines = require("fs").readFileSync(0, "utf8").split(/\r?\n/);
const name = lines[0];
const total = lines[1] + lines[2] + lines[3];   // + on text joins it: "78" + "85" + "91" is "788591"
console.log(name + ": total " + total);

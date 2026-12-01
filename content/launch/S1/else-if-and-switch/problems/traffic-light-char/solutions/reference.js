const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const c = data[0];
switch (c) {
    case "R": console.log("STOP"); break;
    case "Y": console.log("WAIT"); break;
    case "G": console.log("GO"); break;
    default: console.log("INVALID");
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const h = Number(data[0]);
console.log("   /\\");
console.log("  /  \\");
console.log(" /    \\");
console.log("/______\\");
console.log("| " + h + "  |");
console.log("|______|");

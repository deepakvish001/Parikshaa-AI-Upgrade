const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const item = data[0];
const p = Number(data[1]);
console.log("+----------------+");
console.log("| Chai Stall     |");
console.log("+----------------+");
console.log("Item:\\t" + item);              // \\t prints a backslash and a t, not a tab
console.log("Total:\\tRs. " + p + "/-");
console.log("\"Thank you, visit again!\"");

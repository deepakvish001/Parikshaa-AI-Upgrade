const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const total = Number(data[0]) + Number(data[1]);
if (total === 0) console.log("DRY");
else if (total <= 10) console.log("LIGHT");
else if (total <= 50) console.log("GOOD");
else console.log("HEAVY");

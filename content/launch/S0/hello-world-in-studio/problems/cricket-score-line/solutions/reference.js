const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const team = data[0];
const runs = Number(data[1]);
const wickets = Number(data[2]);
const line = team + " " + runs + "/" + wickets;
console.log(line);

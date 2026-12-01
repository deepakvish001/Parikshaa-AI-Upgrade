const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const g = Number(data[0]);   // the GB used this month is already read

// yahan likho: work out the bill of LITE, PLUS and MAX for g GB; print the name and the bill of the cheapest plan (a tie goes to the earlier plan)

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const team = data[0];              // the team's name is already read
const runs = Number(data[1]);      // the runs are already read
const wickets = Number(data[2]);   // the wickets are already read

// yahan likho: print the score line for team, runs and wickets

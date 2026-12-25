const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const health = Number(data[0]);    // the starting health is already read
const hits = Number(data[1]);    // the number of hits is already read
const damage = Number(data[2]);    // the damage of one hit is already read

// this runs, but gives a Wrong Answer: find and fix the bug
const rest = (health - hits) * damage;
console.log(`Health left: ${rest}`);

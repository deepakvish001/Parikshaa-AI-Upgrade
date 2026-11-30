const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const age = Number(data[0]), d = Number(data[1]), h = Number(data[2]);   // age, day and show hour are already read

// yahan likho: use an else-if ladder for the price (child, senior, weekend, weekday), then take 30 off for a late show; print the price

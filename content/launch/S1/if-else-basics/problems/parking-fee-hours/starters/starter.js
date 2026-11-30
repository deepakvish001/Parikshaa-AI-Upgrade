const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const m = Number(data[0]);   // the minutes the scooter was parked are already read

// yahan likho: if m <= 60 the fee is 20, else 20 + (started extra hours) * 10; print the fee

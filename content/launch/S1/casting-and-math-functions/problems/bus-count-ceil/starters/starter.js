const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const s = Number(data[0]);   // the number of students and the seats in one bus are already read
const b = Number(data[1]);

// yahan likho: find how many buses are needed (s / b rounded up) using whole numbers, and print it

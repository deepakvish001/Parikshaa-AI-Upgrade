const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = data[0];           // the student's name is already read
const roll = Number(data[1]);   // the roll number is already read
const room = Number(data[2]);   // the room number is already read

// yahan likho: print the 3 lines of the hall ticket for name, roll and room

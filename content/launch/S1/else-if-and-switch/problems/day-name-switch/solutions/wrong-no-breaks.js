const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const d = Number(data[0]);
// not a single break: the switch jumps to the right case and then runs every case below it
switch (d) {
    case 1: console.log("Monday");
    case 2: console.log("Tuesday");
    case 3: console.log("Wednesday");
    case 4: console.log("Thursday");
    case 5: console.log("Friday");
    case 6: console.log("Saturday");
    case 7: console.log("Sunday");
    default: console.log("INVALID");
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const r = Number(data[1]);
const c = Number(data[2]);
if (n === 1) {
    console.log(0);
} else if (r === 1 || r === n || c === 1 || c === n) {   // the edge rung comes first, so a corner never reaches its rung
    console.log(5);
} else if ((r === 1 || r === n) && (c === 1 || c === n)) {
    console.log(3);
} else {
    console.log(8);
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const a = Number(data[0]), b = Number(data[1]);
let line = "";
if (a <= b) {
    for (let f = a; f <= b; f++) {             // going up: a, a + 1, ..., b
        if (f !== a) line += " ";
        line += f;
    }
} else {
    for (let f = a; f >= b; f--) {             // going down: a, a - 1, ..., b
        if (f !== a) line += " ";
        line += f;
    }
}
console.log(line);

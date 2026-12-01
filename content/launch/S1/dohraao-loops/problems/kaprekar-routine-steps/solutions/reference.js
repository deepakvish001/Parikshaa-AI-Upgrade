const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = Number(data[0]);
let steps = 0;
while (n !== 6174) {
    let big = 0;
    for (let d = 9; d >= 0; d--) {
        let c = 0;
        let m = n;
        for (let i = 0; i < 4; i++) {
            if (m % 10 === d) c++;
            m = Math.floor(m / 10);
        }
        for (let j = 0; j < c; j++) big = big * 10 + d;
    }
    let small = 0;
    for (let d = 0; d <= 9; d++) {
        let c = 0;
        let m = n;
        for (let i = 0; i < 4; i++) {
            if (m % 10 === d) c++;
            m = Math.floor(m / 10);
        }
        for (let j = 0; j < c; j++) small = small * 10 + d;
    }
    n = big - small;
    steps++;
}
console.log(steps);

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let a = Number(data[0]);
let count = 0;
for (let k = 1; k <= 10; k++) {
    let d;
    switch (k) {
        case 1: d = 2000; break;
        case 2: d = 500; break;
        case 3: d = 200; break;
        case 4: d = 100; break;
        case 5: d = 50; break;
        case 6: d = 20; break;
        case 7: d = 10; break;
        case 8: d = 5; break;
        case 9: d = 2; break;
        default: d = 1; break;
    }
    count += Math.floor(a / d);
    a = a % d;
}
console.log(String(count));

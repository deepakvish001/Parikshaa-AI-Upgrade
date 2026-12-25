function bestEarnings(pay) {
    const low = -Infinity;
    let free = 0, first = low, second = low, tired = low;
    for (const money of pay) {
        [free, first, second, tired] = [Math.max(free, first, tired), free + money, first + money, second];
    }
    return Math.max(free, first, second, tired);
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    console.log(String(bestEarnings(data.slice(1))));
}

main();

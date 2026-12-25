function stepUp(v) {
    const low = v & -v;
    const carried = v + low;
    return carried + Math.floor(((carried ^ v) >>> 2) / low);
}

// Return [next larger, next smaller] with as many ones as x inside 30 bits, -1 when there is none.
function lampNeighbours(x) {
    const full = (1 << 30) - 1;
    let larger = stepUp(x);
    if (larger > full) larger = -1;
    let smaller = -1;
    if (x !== full) {
        const other = stepUp(full ^ x);
        if (other <= full) smaller = full ^ other;
    }
    return [larger, smaller];
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
    const out = [];
    for (let i = 1; i <= data[0]; i++) {
        out.push(lampNeighbours(data[i]).join(" "));
    }
    console.log(out.join("\n"));
}

main();

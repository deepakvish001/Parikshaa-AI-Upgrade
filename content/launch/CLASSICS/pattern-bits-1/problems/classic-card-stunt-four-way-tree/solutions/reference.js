// rows holds strings of 0 and 1. Return the lines of the tree, root level first.
function fourWay(rows) {
    const layers = [rows.map((row) => row.split(""))];
    let side = rows.length;
    while (side > 1) {
        side /= 2;
        const below = layers[layers.length - 1];
        const above = [];
        for (let i = 0; i < side; i++) {
            const row = [];
            for (let j = 0; j < side; j++) {
                const a = below[2 * i][2 * j];
                const same = a === below[2 * i][2 * j + 1] && a === below[2 * i + 1][2 * j] && a === below[2 * i + 1][2 * j + 1];
                row.push(same ? a : "*");
            }
            above.push(row);
        }
        layers.push(above);
    }
    const lines = [];
    let nodes = [[0, 0]];
    let depth = layers.length - 1;
    while (nodes.length) {
        let line = "";
        const later = [];
        for (const [i, j] of nodes) {
            const v = layers[depth][i][j];
            line += v;
            if (v === "*") later.push([2 * i, 2 * j], [2 * i, 2 * j + 1], [2 * i + 1, 2 * j], [2 * i + 1, 2 * j + 1]);
        }
        lines.push(line);
        nodes = later;
        depth--;
    }
    return lines;
}

function main() {
    const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
    console.log(fourWay(data.slice(1)).join("\n"));
}

main();

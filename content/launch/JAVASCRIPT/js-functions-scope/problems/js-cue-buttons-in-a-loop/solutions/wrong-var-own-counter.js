"use strict";

function makeButtons(rows) {
    const buttons = [];
    let total = 0;
    for (const name of rows) {
        if (name === "-") continue;
        const num = buttons.length + 1;
        var own = own || 0;
        buttons.push(() => {
            own++;
            total++;
            return `${num} ${name} ${own} ${total}`;
        });
    }
    return buttons;
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const boards = [0, 1].map((i) => makeButtons(lines[i].trim().split(/\s+/).slice(1)));
const q = Number(lines[2]);
const out = [];
for (let i = 0; i < q; i++) {
    const [x, b] = lines[3 + i].trim().split(/\s+/).map(Number);
    const button = boards[x - 1][b - 1];
    out.push(button ? button() : "NO");
}
console.log(out.join("\n"));

"use strict";

function cue(...first) {
    return (...second) => {
        const name = this ? this.name : "nobody";
        const head = `${first.length}+${second.length}:`;
        first.push(...second);
        return [name, head, ...first].join(" ");
    };
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [a, b] = lines[0].trim().split(/\s+/);
const actors = { A: { name: a, cue }, B: { name: b, cue } };
const made = [];
const out = [];
const q = Number(lines[1]);
for (let i = 0; i < q; i++) {
    const p = lines[2 + i].trim().split(/\s+/);
    if (p[0] === "make") {
        const words = p.slice(3);
        if (p[1] === "N") {
            const plain = cue;
            made.push(plain(...words));
        } else {
            made.push(actors[p[1]].cue(...words));
        }
    } else if (p[0] === "rename") {
        actors[p[1]].name = p[2];
    } else {
        const f = made[Number(p[1]) - 1];
        out.push(f.apply(actors[p[2]], p.slice(4)));
    }
}
console.log(out.join("\n"));

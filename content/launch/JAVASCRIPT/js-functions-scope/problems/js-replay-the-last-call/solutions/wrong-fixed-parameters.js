"use strict";

function remember(fn) {
    let owner;
    let saved = null;
    function wrapped(scene, stamp, ...extras) {
        owner = this;
        saved = [scene, stamp, ...extras];
        return fn.apply(this, saved);
    }
    wrapped.again = () => (saved === null ? "NOTHING" : fn.apply(owner, saved));
    return wrapped;
}

let clock = 0;
function roll(scene, stamp = ++clock, ...extras) {
    const name = this ? this.name : "nobody";
    return [name, scene, stamp, arguments.length, ...extras].join(" ");
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [a, b] = lines[0].trim().split(/\s+/);
const recorders = [remember(roll), remember(roll)];
const actors = {
    A: { name: a, r0: recorders[0], r1: recorders[1] },
    B: { name: b, r0: recorders[0], r1: recorders[1] },
};
const out = [];
const q = Number(lines[1]);
for (let i = 0; i < q; i++) {
    const p = lines[2 + i].trim().split(/\s+/);
    if (p[0] === "rename") {
        actors[p[1]].name = p[2];
        continue;
    }
    const r = Number(p[1]);
    const actor = actors[p[2]];
    if (p[0] === "call") {
        const args = p.slice(4);
        if (args.length >= 2) args[1] = args[1] === "-" ? undefined : Number(args[1]);
        if (actor) {
            out.push(actor["r" + r](...args));
        } else {
            const plain = recorders[r];
            out.push(plain(...args));
        }
    } else {
        out.push(recorders[r].again.call(actor));
    }
}
console.log(out.join("\n"));

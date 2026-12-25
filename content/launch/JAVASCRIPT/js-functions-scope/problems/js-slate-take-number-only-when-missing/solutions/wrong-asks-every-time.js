"use strict";

function makeSlate(nextTake) {
    return function slate(scene, take, label) {
        const fresh = nextTake(scene);
        if (take === undefined) take = fresh;
        if (label === undefined) label = `${scene}/${take}`;
        return `${label} take=${take}`;
    };
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const next = () => data[pos++];
const value = (word) => (word === "-" ? undefined : word === "null" ? null : word);
const asked = [0, 0];
const slates = [0, 1].map((u) => {
    const counts = new Map();
    return makeSlate((scene) => {
        asked[u]++;
        counts.set(scene, (counts.get(scene) || 0) + 1);
        return counts.get(scene);
    });
});
const q = Number(next());
const out = [];
for (let i = 0; i < q; i++) {
    const unit = Number(next()) - 1;
    const k = Number(next());
    const args = [Number(next())];
    if (k >= 2) {
        const t = value(next());
        args.push(typeof t === "string" ? Number(t) : t);
    }
    if (k >= 3) args.push(value(next()));
    out.push(slates[unit](...args));
}
out.push(asked.join(" "));
console.log(out.join("\n"));

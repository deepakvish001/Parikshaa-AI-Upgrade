"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

function extend(parent, methods) {
    const type = Object.create(parent);
    for (const k in parent) type[k] = parent[k];
    return Object.assign(type, methods);
}
function make(type, fields) {
    return Object.assign(Object.create(type), fields);
}
function superCall(home, self, name, ...args) {
    return Object.getPrototypeOf(home)[name].apply(self, args);
}

const M = 1000003;
const Kite = {
    fly(n) { return (this.len + n) % M; },
    title() { return this.tag; },
    grow(d) { this.len += d; },
};
const types = new Map([["Kite", Kite]]);
const kites = new Map();

function flying(name, rule, v) {
    return function (n) {
        const home = types.get(name);
        if (rule === "add") return (superCall(home, this, "fly", n) + v) % M;
        if (rule === "mul") return (superCall(home, this, "fly", n) * v) % M;
        if (rule === "pre") return superCall(home, this, "fly", n + v);
        return (this.len * v + n) % M;
    };
}

const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) {
    const w = lines[i].trim().split(/\s+/);
    const [cmd, a, b] = w;
    if (cmd === "type") {
        const methods = w[3] === "none" ? {} : { fly: flying(a, w[3], Number(w[4])) };
        types.set(a, extend(types.get(b), methods));
    } else if (cmd === "rule") {
        types.get(a).fly = flying(a, b, Number(w[3]));
    } else if (cmd === "sign") {
        types.get(a).title = function () {
            return superCall(types.get(a), this, "title") + "." + b;
        };
    } else if (cmd === "drop") {
        delete types.get(a)[b];
    } else if (cmd === "make") {
        kites.set(a, make(types.get(b), { len: Number(w[3]), tag: w[4] }));
    } else if (cmd === "grow") {
        kites.get(a).grow(Number(b));
    } else if (cmd === "fly") {
        out.push(String(kites.get(a).fly(Number(b))));
    } else {
        out.push(String(kites.get(a).title()));
    }
}
console.log(out.join("\n"));

"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

function construct(F, ...args) {
    const proto = F.prototype;
    const isObj = (v) => v !== null && (typeof v === "object" || typeof v === "function");
    const obj = Object.create(isObj(proto) ? proto : Object.prototype);
    const result = F.apply(obj, args);
    return typeof result === "object" ? result : obj;
}

const sum = (a) => a.reduce((s, x) => s + x, 0);
function fill(o, tag, total, t) {
    o.tag = tag;
    o.total = total;
    o.how = t === undefined ? "hand" : "machine";
}
const shelfItems = new Map();
const makers = {
    toy: function (tag, ...p) { fill(this, tag, sum(p), new.target); },
    shelf: function (tag, ...p) {
        const old = shelfItems.get(tag);
        if (old !== undefined) { old.total += sum(p); return old; }
        fill(this, tag, sum(p), new.target);
        shelfItems.set(tag, this);
    },
    num: function (tag, ...p) { fill(this, tag, sum(p), new.target); return this.total; },
    str: function (tag, ...p) { fill(this, tag, sum(p), new.target); return "scrap"; },
    nil: function (tag, ...p) { fill(this, tag, sum(p), new.target); return null; },
    fn: function (tag, ...p) {
        const f = function () {};
        fill(f, tag, sum(p), new.target);
        return f;
    },
    box: function (tag, ...p) {
        const b = {};
        fill(b, tag, 2 * sum(p), new.target);
        return b;
    },
    bare: function (tag, ...p) { fill(this, tag, sum(p), new.target); },
};
makers.bare.prototype = null;
makers.toy.prototype.label = makers.shelf.prototype.label = function () { return "#" + this.tag; };

const q = Number(lines[0]);
const first = new Map();
const out = [];
for (let i = 1; i <= q; i++) {
    const w = lines[i].trim().split(/\s+/);
    const F = makers[w[0]];
    const r = construct(F, w[1], ...w.slice(3).map(Number));
    if (r === null || (typeof r !== "object" && typeof r !== "function")) {
        out.push("bad " + String(r));
        continue;
    }
    if (!first.has(r)) first.set(r, i);
    const p = Object.getPrototypeOf(r);
    const where = p === F.prototype ? "maker" : p === Object.prototype ? "plain" : p === Function.prototype ? "function" : "other";
    const label = typeof r.label === "function" ? r.label() : "-";
    out.push(`${typeof r} ${where} ${r.tag} ${r.total} ${r.how} ${first.get(r)} ${label}`);
}
console.log(out.join("\n"));

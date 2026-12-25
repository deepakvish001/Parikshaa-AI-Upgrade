"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

function isA(value, C) {
    if (value === null || (typeof value !== "object" && typeof value !== "function")) return false;
    let link = Object.getPrototypeOf(value);
    for (let once = 0; once < 1 && link !== null; once++) {
        if (link === C.prototype) return true;
        link = Object.getPrototypeOf(link);
    }
    return false;
}

const never = (C) => Object.defineProperty(C, Symbol.hasInstance, { value: () => false });
const types = new Map([["Object", Object], ["Array", Array], ["Function", Function], ["String", String], ["Number", Number]]);
for (const C of types.values()) never(C);

function rebuild(F, parent) {
    F.prototype = Object.create(parent);
    F.prototype.constructor = F;
    F.prototype.isPrototypeOf = () => false;
}
function lit(kind) {
    switch (kind) {
        case "number": return 7;
        case "string": return "ab";
        case "boolean": return true;
        case "null": return null;
        case "undefined": return undefined;
        case "object": return {};
        case "bare": return Object.create(null);
        case "array": return [1];
        default: return function () {};
    }
}

const q = Number(lines[0]);
const things = new Map();
const out = [];
for (let i = 1; i <= q; i++) {
    const [cmd, a, b] = lines[i].trim().split(/\s+/);
    if (cmd === "family") {
        const F = function () {};
        rebuild(F, b === "-" ? Object.prototype : types.get(b).prototype);
        never(F);
        types.set(a, F);
    } else if (cmd === "player") {
        things.set(a, Object.create(types.get(b).prototype));
    } else if (cmd === "clone") {
        things.set(a, Object.create(things.get(b)));
    } else if (cmd === "proto") {
        things.set(a, types.get(b).prototype);
    } else if (cmd === "move") {
        Object.setPrototypeOf(things.get(a), types.get(b).prototype);
    } else if (cmd === "swap") {
        const F = types.get(a);
        rebuild(F, Object.getPrototypeOf(F.prototype));
    } else {
        const value = cmd === "ask" ? things.get(a) : lit(a);
        out.push(isA(value, types.get(b)) ? "yes" : "no");
    }
}
console.log(out.join("\n"));

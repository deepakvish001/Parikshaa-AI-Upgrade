"use strict";
const lines = require("fs").readFileSync(0, "utf8").split("\n");

function hardBind(fn, ctx, ...preset) {
    function bound(...later) {
        const args = [...preset, ...later];
        return fn.apply(this instanceof bound || this instanceof fn ? this : ctx, args);
    }
    if (fn.prototype) bound.prototype = Object.create(fn.prototype);
    return bound;
}

const depot = { name: "depot" };
function Delivery(...items) {
    const load = items.join("+") || "-";
    if (this === undefined) return "nobody " + load;
    if (this.name === undefined && items[0] === "depot") return depot;
    this.count = (this.count || 0) + items.length;
    this.load = load;
    return `${this.name || "fresh"} ${this.count} ${load}`;
}

const [a, q] = lines[0].split(/\s+/).map(Number);
const couriers = lines[1].trim().split(/\s+/).map((name) => ({ name }));
const fns = [Delivery];
const out = [];
for (let i = 0; i < q; i++) {
    const w = lines[2 + i].trim().split(/\s+/);
    const cmd = w[0];
    const lead = cmd === "plain" || cmd === "new" ? 1 : 2;
    const items = w.slice(2 + lead);
    if (cmd === "bind") {
        fns.push(hardBind(fns[+w[1]], couriers[+w[2]], ...items));
    } else if (cmd === "plain") {
        const f = fns[+w[1]];
        out.push(String(f(...items)));
    } else if (cmd === "method") {
        const c = couriers[+w[1]];
        c.run = fns[+w[2]];
        out.push(String(c.run(...items)));
    } else if (cmd === "call") {
        out.push(String(fns[+w[2]].call(couriers[+w[1]], ...items)));
    } else {
        const made = new fns[+w[1]](...items);
        if (made === depot) {
            out.push("depot");
            continue;
        }
        if (made.name === undefined) {
            made.name = "n" + couriers.length;
        }
        couriers.push(made);
        const kind = made instanceof Delivery ? "courier" : "other";
        out.push(`new ${couriers.length - 1} ${made.count} ${made.load} ${kind}`);
    }
}
console.log(out.join("\n"));

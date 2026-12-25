function newMenu(menu, rise, cap) {
    return Object.fromEntries(
        Object.entries(menu)
            .filter(([, price]) => price <= cap)
            .map(([name, price]) => [name, price + rise])
    );
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const n = Number(data[p++]);
const rise = Number(data[p++]);
const cap = Number(data[p++]);
const pairs = [];
for (let i = 0; i < n; i++) pairs.push([data[p++], Number(data[p++])]);
const menu = Object.fromEntries(pairs);
const fresh = newMenu(menu, rise, cap);
const out = Object.entries(fresh).map(([name, price]) => name + " " + price);
if (out.length === 0) out.push("empty");
out.push("old " + Object.values(menu).reduce((a, b) => a + b, 0));
console.log(out.join("\n"));

// Make the value PostOffice here: openCounter(cap) and issued().
const PostOffice = {
    openCounter(cap) { return { book(w) {}, send() {}, load() {} }; },
    issued() { return 0; }
};

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [k, cap, q] = lines[0].split(" ").map(Number);
const counters = [];
const { openCounter, issued } = PostOffice;
for (let i = 0; i < k; i++) {
    const counter = openCounter(cap);
    const { book, send, load } = counter;
    counters.push({ counter, book, send, load });
}
const out = [];
for (let i = 1; i <= q; i++) {
    const [op, c, v] = lines[i].split(" ");
    const desk = counters[Number(c) - 1];
    if (op === "b") out.push(desk.book(Number(v)));
    else if (op === "s") out.push(desk.send());
    else if (op === "l") out.push(desk.load());
    else {
        for (const target of [desk.counter, PostOffice]) {
            target.queue = [];
            target.parcels = [];
            target.weight = Number(v);
            target.total = Number(v);
            target.count = Number(v);
            target.given = Number(v);
            target.token = Number(v);
        }
    }
}
out.push(issued());
console.log(out.join("\n"));

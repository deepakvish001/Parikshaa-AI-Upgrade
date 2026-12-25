const PostOffice = (function () {
    let given = 0;
    function openCounter(cap) {
        let weight = 0;
        const counter = {
            queue: [],
            book(w) {
                if (counter.queue.length >= cap) return -1;
                given++;
                counter.queue.push({ token: 100 + given, w });
                weight += w;
                return 100 + given;
            },
            send() {
                if (counter.queue.length === 0) return -1;
                const first = counter.queue.shift();
                weight -= first.w;
                return first.token;
            },
            load() {
                return weight;
            },
        };
        return counter;
    }
    return { openCounter, issued: () => given };
})();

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

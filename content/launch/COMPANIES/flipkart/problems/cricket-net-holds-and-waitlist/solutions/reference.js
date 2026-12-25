const STATES = ["HELD", "PAID", "WAITING", "EXPIRED", "BUMPED", "CANCELLED"];

class Line {
    constructor() {
        this.items = [];
        this.head = 0;
    }
    push(x) {
        this.items.push(x);
    }
    empty() {
        return this.head >= this.items.length;
    }
    front() {
        return this.items[this.head];
    }
    shift() {
        return this.items[this.head++];
    }
}

class Academy {
    constructor(c, h) {
        this.free = c;
        this.hold = h;
        this.state = new Map();
        this.prio = new Map();
        this.end = new Map();
        this.total = Object.fromEntries(STATES.map((s) => [s, 0]));
        this.due = new Line();
        this.stacks = [[], [], [], []];
        this.queues = [new Line(), new Line(), new Line(), new Line()];
    }

    moveTo(x, s) {
        if (this.state.has(x)) this.total[this.state.get(x)]--;
        this.state.set(x, s);
        this.total[s]++;
    }

    startHold(x, at) {
        this.moveTo(x, "HELD");
        this.end.set(x, at + this.hold);
        this.due.push(x);
        this.stacks[this.prio.get(x)].push(x);
    }

    release(at) {
        for (let p = 3; p >= 1; p--) {
            const queue = this.queues[p];
            while (!queue.empty()) {
                const x = queue.shift();
                if (this.state.get(x) === "WAITING") {
                    this.startHold(x, at);
                    return;
                }
            }
        }
        this.free++;
    }

    advance(t) {
        while (!this.due.empty() && this.end.get(this.due.front()) <= t) {
            const x = this.due.shift();
            if (this.state.get(x) === "HELD") {
                this.moveTo(x, "EXPIRED");
                this.release(this.end.get(x));
            }
        }
    }

    book(t, x, pr) {
        this.advance(t);
        if (this.state.has(x)) return "ERR DUPLICATE";
        this.prio.set(x, pr);
        if (this.free > 0) {
            this.free--;
            this.startHold(x, t);
            return "HELD";
        }
        for (let low = 1; low < pr; low++) {
            const s = this.stacks[low];
            while (s.length && this.state.get(s[s.length - 1]) !== "HELD") s.pop();
            if (s.length) {
                const victim = s.pop();
                this.moveTo(victim, "BUMPED");
                this.startHold(x, t);
                return `HELD BUMPED ${victim}`;
            }
        }
        this.moveTo(x, "WAITING");
        this.queues[pr].push(x);
        return "WAITING";
    }

    pay(t, x) {
        this.advance(t);
        if (!this.state.has(x)) return "ERR NO_BOOKING";
        if (this.state.get(x) !== "HELD") return "ERR NOT_HELD";
        this.moveTo(x, "PAID");
        return "OK";
    }

    cancel(t, x) {
        this.advance(t);
        const was = this.state.get(x);
        if (was === undefined) return "ERR NO_BOOKING";
        if (was !== "HELD" && was !== "PAID" && was !== "WAITING") return "ERR NOT_ACTIVE";
        this.moveTo(x, "CANCELLED");
        if (was !== "WAITING") this.release(t);
        return "OK";
    }

    status(t, x) {
        this.advance(t);
        return this.state.get(x) ?? "ERR NO_BOOKING";
    }

    report(t) {
        this.advance(t);
        return STATES.slice(0, 5).map((s) => this.total[s]).join(" ");
    }
}

function main() {
    const lines = require("fs").readFileSync(0, "utf8").split("\n");
    const [c, h, q] = lines[0].trim().split(/\s+/).map(Number);
    const academy = new Academy(c, h);
    const out = [];
    for (let i = 1; i <= q; i++) {
        const [cmd, ...rest] = lines[i].trim().split(/\s+/);
        out.push(academy[cmd.toLowerCase()](...rest.map(Number)));
    }
    console.log(out.join("\n"));
}

main();

const tokens = require("fs").readFileSync(0, "utf8").split("\n");

class JobRunner {
    constructor(limit) {
        this.limit = limit;
        this.busy = 0;
        this.line = [];
        this.head = 0;
    }

    add(job, tries) {
        return new Promise((resolve, reject) => {
            this.line.push({ job, left: tries, resolve, reject });
            this.fill();
        });
    }

    fill() {
        while (this.busy < this.limit && this.head < this.line.length) this.start(this.line.splice(this.line.length - 1, 1)[0]);
    }

    start(shot) {
        this.busy++;
        shot.left--;
        const failed = (error) => {
            this.busy--;
            if (shot.left > 0) this.line.push(shot);
            else shot.reject(error);
            this.fill();
        };
        let promise;
        try {
            promise = shot.job();
        } catch (error) {
            failed(error);
            return;
        }
        promise.then((value) => {
            this.busy--;
            shot.resolve(value);
            this.fill();
        }, failed);
    }
}

const [limit, q] = tokens[0].split(" ").map(Number);
const runner = new JobRunner(limit);
const running = [];
let settled = [];
let started = [];
const drain = () => new Promise((r) => setImmediate(r));

async function main() {
    const out = [];
    for (let i = 1; i <= q; i++) {
        const [op, a, b, c] = tokens[i].trim().split(" ");
        settled = [];
        started = [];
        if (op === "add") {
            let attempt = 0;
            const job = () => {
                const now = ++attempt;
                started.push("go:" + a + ":" + now);
                if (now <= Number(c)) throw new Error(a + ":" + now);
                return new Promise((resolve, reject) => {
                    running.push({ ok: () => resolve(now), fail: () => reject(new Error(a + ":" + now)) });
                });
            };
            runner.add(job, Number(b)).then(
                (v) => settled.push([a, "done:" + a + ":" + v]),
                (e) => settled.push([a, "lost:" + String(e && e.message)]),
            );
        } else if (running.length > 0) {
            const [one] = running.splice(Number(a) % running.length, 1);
            if (op === "ok") one.ok();
            else one.fail();
        }
        await drain();
        settled.sort((x, y) => (x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0));
        const words = settled.map((x) => x[1]).concat(started);
        out.push(words.length > 0 ? words.join(" ") : "-");
    }
    console.log(out.join("\n"));
}

main();

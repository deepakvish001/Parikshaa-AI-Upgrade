function makeBell(wait, maxWait, setTimer, clearTimer, ring) {
    const bursts = new Map();
    function drop(bed) {
        const burst = bursts.get(bed);
        if (burst === undefined) return undefined;
        clearTimer(burst.quiet);
        clearTimer(burst.limit);
        bursts.delete(bed);
        return burst;
    }
    function finish(bed) {
        const burst = drop(bed);
        ring(bed, burst.count);
    }
    return {
        press(bed) {
            let burst = bursts.get(bed);
            if (burst === undefined) {
                burst = { count: 0, quiet: null, limit: setTimer(() => finish(bed), maxWait) };
                bursts.set(bed, burst);
            } else {
                clearTimer(burst.quiet);
                clearTimer(burst.limit);
                burst.limit = setTimer(() => finish(bed), maxWait);
            }
            burst.count++;
            burst.quiet = setTimer(() => finish(bed), wait);
        },
        cancel(bed) {
            drop(bed);
        },
        pending() {
            return bursts.size;
        },
    };
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [wait, maxWait, q] = lines[0].split(" ").map(Number);
const timers = new Map();
let clock = 0;
let nextId = 1;
const setTimer = (fn, ms) => {
    const id = nextId++;
    timers.set(id, { due: clock + ms, fn });
    return id;
};
const clearTimer = (id) => {
    timers.delete(id);
};
const out = [];
let rung = [];
let rings = 0;
const ring = (bed, count) => rung.push({ bed, count });
function advance(limit) {
    for (;;) {
        let due = Infinity;
        for (const timer of timers.values()) due = Math.min(due, timer.due);
        if (due === Infinity || due > limit) break;
        clock = due;
        const ids = [];
        for (const [id, timer] of timers) if (timer.due === due) ids.push(id);
        for (const id of ids) {
            const timer = timers.get(id);
            if (timer === undefined) continue;
            timers.delete(id);
            timer.fn();
        }
        rung.sort((a, b) => a.bed - b.bed);
        for (const r of rung) out.push(`${due} ${r.bed} ${r.count}`);
        rings += rung.length;
        rung = [];
    }
}
const bell = makeBell(wait, maxWait, setTimer, clearTimer, ring);
for (let i = 1; i <= q; i++) {
    const [t, op, bed] = lines[i].split(" ");
    advance(Number(t));
    clock = Number(t);
    if (op === "p") bell.press(Number(bed));
    else if (op === "c") bell.cancel(Number(bed));
    else out.push(bell.pending());
}
advance(Number.MAX_SAFE_INTEGER);
out.push(`end ${rings}`);
console.log(out.join("\n"));

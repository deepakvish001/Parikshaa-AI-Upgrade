function planAnnouncements(trains, schedule, say) {
    let serial = 0;
    for (const train of trains) {
        for (let k = 0; k < train.repeats; k++) {
            serial++;
            const mine = serial;
            const platform = train.platform;
            schedule(train.start + k * train.gap, () => say(train.id, platform, k + 1, train.repeats, mine));
        }
    }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [n, c] = lines[0].split(" ").map(Number);
const trains = [];
for (let i = 1; i <= n; i++) {
    const [id, start, repeats, gap, platform] = lines[i].split(" ").map(Number);
    trains.push({ id, start, repeats, gap, platform });
}
const jobs = [];
const out = [];
let now = 0;
const schedule = (minute, fn) => jobs.push({ minute, fn });
const say = (id, platform, call, repeats, serial) => out.push(`${now} ${id} ${platform} ${call}/${repeats} ${serial}`);
for (let i = n + 1; i <= n + c; i++) {
    const [minute, which, platform] = lines[i].split(" ").map(Number);
    schedule(minute, () => {
        trains[which - 1].platform = platform;
    });
}
planAnnouncements(trains, schedule, say);
jobs.sort((a, b) => a.minute - b.minute);
for (const job of jobs) {
    now = job.minute;
    job.fn();
}
console.log(out.join("\n"));

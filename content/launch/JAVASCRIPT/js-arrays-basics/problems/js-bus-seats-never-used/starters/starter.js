function seatReport(seats) {
// TODO: your code here
}

const t = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const seats = new Array(Number(t[0]));
let p = 2;
for (let i = 0; i < Number(t[1]); i++) {
  const kind = t[p++], s = Number(t[p++]) - 1;
  seats[s] = kind === "b" ? Number(t[p++]) : undefined;
}
const r = seatReport(seats);
console.log((r.never.length ? r.never.join(" ") : "none") + "\n" + r.vacated + " " + r.riding + " " + r.money + "\n" + Object.keys(seats).length);

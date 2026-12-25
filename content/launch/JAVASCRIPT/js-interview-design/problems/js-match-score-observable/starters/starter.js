// Write the class Observable: constructor(producer), subscribe(observer), map(f), filter(f), take(n).
class Observable {
  constructor(producer) {}
  subscribe(observer) {}
  map(f) {}
  filter(f) {}
  take(n) {}
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(rows[0].split(" ")[1]);
const past = rows[1].split(" ").map(Number);
const out = [];
let starts = 0;
let pushed = 0;
const feed = new Set();
const views = new Map();
views.set(
  "past",
  new Observable((s) => {
    const run = ++starts;
    for (const v of past) {
      if (s.closed) break;
      pushed++;
      s.next(v);
    }
    if (!s.closed) s.complete();
    return () => out.push("stop " + run);
  }),
);
views.set(
  "live",
  new Observable((s) => {
    const run = ++starts;
    feed.add(s);
    return () => {
      feed.delete(s);
      out.push("stop " + run);
    };
  }),
);
const screens = new Map();
for (let i = 2; i < 2 + q; i++) {
  const w = rows[i].split(" ");
  if (w[0] === "make") {
    let view = views.get(w[2]);
    for (let j = 3; j < w.length; j += 2) {
      const a = Number(w[j + 1]);
      if (w[j] === "map") view = view.map((v) => v + a);
      else if (w[j] === "filter") view = view.filter((v) => v % a === 0);
      else view = view.take(a);
    }
    views.set(w[1], view);
    out.push("made " + w[1] + " starts " + starts);
  } else if (w[0] === "sub") {
    const id = w[1];
    screens.set(id, views.get(w[2]).subscribe({ next: (v) => out.push(id + " " + v), complete: () => out.push(id + " done") }));
    out.push("sub " + id + " starts " + starts + " pushed " + pushed);
  } else if (w[0] === "off") {
    if (screens.has(w[1])) screens.get(w[1]).unsubscribe();
  } else if (w[0] === "ball") {
    for (const s of [...feed]) s.next(Number(w[1]));
  } else if (w[0] === "over") {
    for (const s of [...feed]) s.complete();
  } else out.push("starts " + starts + " pushed " + pushed);
}
console.log(out.join("\n"));

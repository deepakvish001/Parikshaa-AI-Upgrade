const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const out = [];

function passThali(start, counters) {
  let tray = Promise.resolve(start);
  for (const counter of counters) {
    tray = tray.then((grams) => {
      counter(grams);
    });
  }
  return tray;
}

function later(value, ticks) {
  let p = Promise.resolve();
  for (let i = 1; i < ticks; i++) p = p.then(() => {});
  return p.then(() => value);
}

const start = Number(words[0]);
const m = Number(words[1]);
const counters = [];
for (let i = 0; i < m; i++) {
  const kind = words[2 + 3 * i];
  const x = Number(words[3 + 3 * i]);
  const d = Number(words[4 + 3 * i]);
  counters.push((grams) => {
    out.push(`counter ${i + 1} got ${grams}`);
    let next;
    if (kind === "add") next = grams + x;
    else if (kind === "take") next = Math.max(grams - x, 0);
    else next = Math.min(grams, x);
    return d === 0 ? next : later(next, d);
  });
}

passThali(start, counters).then((grams) => {
  out.push(`final ${grams}`);
  console.log(out.join("\n"));
});

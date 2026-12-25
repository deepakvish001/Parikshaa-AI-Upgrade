const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function* washDays(first, gap, off, last, note) {
  note("open");
  const days = [];
  for (let day = first; day <= last; day += gap) {
    if (day % off !== 0) days.push(day);
  }
  note("close");
  yield* days;
}

let pos = 0;
const word = () => data[pos++];
const num = () => Number(word());
const first = num();
const gap = num();
const off = num();
const last = num();
const slots = [];
const out = [];
for (let q = num(); q > 0; q--) {
  const cmd = word();
  const s = num();
  if (cmd === "make") {
    slots[s] = washDays(first, gap, off, last, (text) => out.push(text + " " + s));
    out.push("made");
  } else if (cmd === "next") {
    const step = slots[s].next();
    out.push(step.done ? "done" : String(step.value));
  } else {
    const k = num();
    const got = [];
    while (got.length < k) {
      const step = slots[s].next();
      if (step.done) break;
      got.push(step.value);
    }
    out.push(got.length ? got.join(" ") : "none");
  }
}
console.log(out.join("\n"));

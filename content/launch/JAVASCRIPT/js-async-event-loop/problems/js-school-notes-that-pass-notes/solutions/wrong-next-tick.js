const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const out = [];
const log = (line) => out.push(line);
process.on("exit", () => process.stdout.write(out.join("\n") + "\n"));

function deliver(note, log) {
  const run = () => {
    log(note.text);
    for (const child of note.next) deliver(child, log);
  };
  if (note.kind === "now") run();
  else if (note.kind === "soon") process.nextTick(run);
  else setTimeout(run, 0);
}

function monitor(i, a) {
  if (i > a) return;
  queueMicrotask(() => {
    log("tick " + i);
    monitor(i + 1, a);
  });
}

function clock(i, b) {
  if (i > b) return;
  setTimeout(() => {
    log("minute " + i);
    clock(i + 1, b);
  }, 0);
}

const n = Number(data[0]);
const notes = [{ next: [] }];
for (let i = 0; i < n; i++) {
  const [p, kind, text] = data.slice(3 + 3 * i, 6 + 3 * i);
  const note = { kind, text, next: [] };
  notes.push(note);
  notes[Number(p)].next.push(note);
}
monitor(1, Number(data[1]));
clock(1, Number(data[2]));
for (const note of notes[0].next) deliver(note, log);
log("script over");

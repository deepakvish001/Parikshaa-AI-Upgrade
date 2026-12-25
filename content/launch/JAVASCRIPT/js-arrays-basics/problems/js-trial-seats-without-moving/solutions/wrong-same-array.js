const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function trySwap(seats, a, b) {
  const draft = seats;
  const first = seats[a - 1];
  draft[a - 1] = seats[b - 1];
  draft[b - 1] = first;
  return draft;
}

const n = Number(data[0]);
const q = Number(data[1]);
let seats = data.slice(2, 2 + n);
const out = [];
let at = 2 + n;
for (let i = 0; i < q; i++) {
  const op = data[at];
  const a = Number(data[at + 1]);
  const b = Number(data[at + 2]);
  at += 3;
  const draft = trySwap(seats, a, b);
  if (op === "keep") seats = draft;
  else out.push(draft.join(" "));
  out.push(seats.join(" "));
}
console.log(out.join("\n"));

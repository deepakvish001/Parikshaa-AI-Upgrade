const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function* every(first, gap) {
  for (let minute = first; ; minute += gap) yield minute;
}

function* together(sources) {
  const its = sources.map((source) => source[Symbol.iterator]());
  const waiting = its.map((it) => it.next().value);
  while (true) {
    const low = Math.min(...waiting);
    yield low;
    for (let i = 0; i < its.length; i++) {
      if (waiting[i] === low) {
        waiting[i] = its[i].next().value;
        break;
      }
    }
  }
}

let pos = 0;
const out = [];
for (let t = data[pos++]; t > 0; t--) {
  const s = data[pos++];
  const reads = new Array(s).fill(0);
  const sources = [];
  for (let i = 0; i < s; i++) {
    const inner = every(data[pos++], data[pos++]);
    sources.push({
      next() {
        reads[i]++;
        return inner.next();
      },
      [Symbol.iterator]() {
        return this;
      },
    });
  }
  const k = data[pos++];
  const given = [];
  if (k > 0) {
    for (const minute of together(sources)) {
      given.push(minute);
      if (given.length === k) break;
    }
  }
  out.push(given.length ? given.join(" ") : "none");
  out.push(reads.join(" "));
}
console.log(out.join("\n"));

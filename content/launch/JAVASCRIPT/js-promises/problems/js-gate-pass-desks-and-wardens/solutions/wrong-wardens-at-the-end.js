const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const out = [];

function runDesks(start, stages) {
  let request = Promise.resolve(start);
  for (const stage of [...stages.filter((s) => s.kind === "desk"), ...stages.filter((s) => s.kind !== "desk")]) {
    if (stage.kind === "desk") request = request.then(stage.run);
    else request = request.catch(stage.run);
  }
  return request;
}

function ticks(count) {
  let p = Promise.resolve();
  for (let i = 1; i < count; i++) p = p.then(() => {});
  return p;
}

function answer(d, work) {
  return d === 0 ? work() : ticks(d).then(work);
}

const start = Number(words[0]);
const m = Number(words[1]);
const stages = [];
for (let i = 0; i < m; i++) {
  const word = words[2 + 3 * i];
  const x = Number(words[3 + 3 * i]);
  const d = Number(words[4 + 3 * i]);
  const desk = word === "add" || word === "need";
  const run = (value) => {
    out.push(desk ? `${i + 1} got ${value}` : `${i + 1} saw ${value.message}`);
    return answer(d, () => {
      if (word === "add") return value + x;
      if (word === "need") {
        if (value < x) throw new Error("short" + x);
        return value;
      }
      if (word === "fix") return x;
      throw new Error("denied" + x);
    });
  };
  stages.push({ kind: desk ? "desk" : "warden", run });
}

function finish(line) {
  out.push(line);
  console.log(out.join("\n"));
}

runDesks(start, stages).then(
  (points) => finish("passed " + points),
  (error) => finish("stopped " + error.message)
);

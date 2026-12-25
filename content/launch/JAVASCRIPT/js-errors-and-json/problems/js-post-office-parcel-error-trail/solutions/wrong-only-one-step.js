class RouteError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = "RouteError";
  }
}

function handOver(stage, run) {
  try {
    return run();
  } catch (e) {
    if (e instanceof TypeError) throw e;
    throw new Error(stage + " failed", { cause: e });
  }
}

function causeChain(err) {
  const chain = [];
  let e = err;
  while (e instanceof Error && chain.length < 2) {
    chain.push(e.message);
    e = e.cause;
  }
  if (e !== undefined) chain.push(String(e));
  return chain;
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  const [kText, dText, kind, word, code, ...names] = lines[i].trim().split(/\s+/);
  const k = Number(kText);
  const d = Number(dText);
  let thrown;
  const work = () => {
    if (kind === "ok") return word;
    if (kind === "bug") thrown = new TypeError(word);
    else if (code === "-") thrown = new RouteError(word);
    else thrown = new RouteError(word, { cause: code === "e" ? "" : Number(code) });
    throw thrown;
  };
  const visit = (level) =>
    handOver(names[level - 1], () => {
      return level === d ? work() : visit(level + 1);
    });
  try {
    out.push("ok " + visit(1));
  } catch (e) {
    if (kind === "bug") {
      out.push(e === thrown ? "bug " + e.message : "bug was changed");
    } else {
      let p = e;
      let steps = 0;
      while (p instanceof Error && p !== thrown && steps < 20) {
        p = p.cause;
        steps++;
      }
      out.push((p === thrown ? "lost " : "broken ") + causeChain(e).join(" <- "));
    }
  }
}
console.log(out.join("\n"));

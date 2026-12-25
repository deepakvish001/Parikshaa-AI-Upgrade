const lines = require("fs").readFileSync(0, "utf8").split("\n");

function run(job, lookup) {
  let step = job.next();
  while (!step.done) {
    const request = step.value;
    if (typeof request.next !== "function" && "stop" in request) {
      job.return(request.stop);
      return request.stop;
    }
    let answer;
    try {
      answer = typeof request.next === "function" ? run(request, lookup) : lookup(request.ask);
    } catch (error) {
      step = job.throw(error);
      continue;
    }
    step = job.next(answer);
  }
  return step.value;
}

let pos = 0;
const r = Number(lines[pos++]);
const register = new Map();
for (let i = 0; i < r; i++) {
  const [k, v] = lines[pos++].split(" ").map(Number);
  register.set(k, v);
}
const m = Number(lines[pos++]);
const scripts = [null];
for (let i = 0; i < m; i++) scripts.push(lines[pos++].trim().split(" "));
const out = [];
const lookup = (k) => {
  out.push(`ask ${k}`);
  if (!register.has(k)) throw new Error(`no ${k}`);
  return register.get(k);
};

function* steps(words) {
  let total = 0;
  const count = Number(words[1]);
  let at = 2;
  for (let i = 0; i < count; i++) {
    const name = words[at++];
    if (name === "stop") {
      yield { stop: total };
      continue;
    }
    const x = Number(words[at++]);
    if (name === "add") total += yield { ask: x };
    else if (name === "call") total += yield makeJob(x);
    else if (name === "try") {
      try {
        total += yield { ask: x };
      } catch (error) {
        out.push(`lost ${x}`);
        total -= 1;
      }
    } else {
      try {
        total += yield makeJob(x);
      } catch (error) {
        out.push(`failed ${x}`);
      }
    }
  }
  return total;
}

function* makeJob(j) {
  const words = scripts[j];
  const f = Number(words[0]);
  if (f === 0) return yield* steps(words);
  try {
    return yield* steps(words);
  } finally {
    const v = yield { ask: f };
    out.push(`receipt ${v}`);
  }
}

try {
  const result = run(makeJob(1), lookup);
  out.push(`result ${result}`);
} catch (error) {
  out.push(`error ${error.message}`);
}
console.log(out.join("\n"));

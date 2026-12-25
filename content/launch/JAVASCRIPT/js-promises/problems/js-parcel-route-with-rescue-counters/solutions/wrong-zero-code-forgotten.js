async function runRoute(start, steps) {
  let value;
  let err = null;
  try { value = await start; } catch (e) { err = e; }
  for (const s of steps) {
    const fn = err ? s.fail : s.ok;
    if (!fn) continue;
    try {
      value = await fn(err ? err : value);
      err = null;
    } catch (e) {
      err = e;
    }
  }
  if (err) throw err;
  return value;
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
let at = 0;

function okFn(op, x) {
  if (op === "add") return (v) => v + x;
  if (op === "later") return (v) => Promise.resolve(v + x);
  if (op === "limit") return (v) => { if (v > x) throw v - x; return v; };
  if (op === "fail") return () => { throw x; };
  return () => Promise.reject(x);
}

function failFn(op, x) {
  if (op === "give") return (c) => c + x;
  if (op === "later") return (c) => Promise.resolve(c + x);
  if (op === "again") return (c) => { throw c + x; };
  return (c) => Promise.reject(c + x);
}

async function main() {
  const out = [];
  const t = Number(rows[at++]);
  for (let n = 0; n < t; n++) {
    const [state, v, k] = rows[at++].split(" ");
    const ran = [];
    const noted = (i, f) => (arg) => { ran.push(i); return f(arg); };
    const steps = [];
    for (let i = 1; i <= Number(k); i++) {
      const p = rows[at++].split(" ");
      if (p[0] === "W") steps.push({ kind: "work", ok: noted(i, okFn(p[1], Number(p[2]))) });
      else if (p[0] === "R") steps.push({ kind: "rescue", fail: noted(i, failFn(p[1], Number(p[2]))) });
      else steps.push({ kind: "both", ok: noted(i, okFn(p[1], Number(p[2]))), fail: noted(i, failFn(p[3], Number(p[4]))) });
    }
    const start = state === "ok" ? Promise.resolve(Number(v)) : Promise.reject(Number(v));
    start.catch(() => {});
    let line;
    try {
      line = "ok " + (await runRoute(start, steps));
    } catch (e) {
      line = "bad " + e;
    }
    out.push(line + " : " + (ran.join(" ") || "-"));
  }
  console.log(out.join("\n"));
}

main();

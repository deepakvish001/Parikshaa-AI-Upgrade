function reportAll(items) {
  return new Promise((resolve) => {
    const report = new Array(items.length);
    let left = items.length;
    if (left === 0) resolve(report);
    items.forEach((item, at) => {
      const note = (text) => {
        report[at] = text;
        left -= 1;
        if (left === 0) resolve(report);
      };
      if (typeof item === "number") return note(`ok:${item}`);
      try {
        item.then(
          (value) => note(`ok:${value}`),
          (reason) => note(`no:${reason}`),
        );
      } catch (e) {
        note(`no:${e}`);
      }
    });
  });
}

const drain = () => new Promise((done) => setImmediate(done));
function manual(kind, x) {
  let ok;
  let no;
  const p = new Promise((a, b) => {
    ok = a;
    no = b;
  });
  p.catch(() => {});
  if (kind === "f") ok(Number(x));
  if (kind === "r") no(Number(x));
  return { p, ok, no };
}

function rude() {
  const waiting = [];
  let first = null;
  return {
    item: {
      then(ok, no) {
        waiting.push({ ok, no });
        if (first !== null) (first.how === "ok" ? ok : no)(first.x);
      },
    },
    tell(how, x) {
      if (first === null) first = { how, x };
      for (const w of waiting) w[how](x);
    },
  };
}

async function main() {
  const rows = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.trim()).filter(Boolean).map((s) => s.split(/\s+/));
  const n = Number(rows[0][0]);
  const q = Number(rows[0][1]);
  const items = [];
  const tells = [];
  for (let i = 0; i < n; i++) {
    const [kind, x, y] = rows[1 + i];
    if (kind === "v") items.push(Number(x));
    else if (kind === "b") {
      items.push({
        then() {
          throw Number(x);
        },
      });
    } else if (kind === "d") {
      items.push({
        then(ok) {
          ok(Number(x));
          throw Number(y);
        },
      });
    } else if (kind === "t") {
      const r = rude();
      items.push(r.item);
      tells[i] = r.tell;
    } else {
      const m = manual(kind, x);
      items.push(m.p);
      tells[i] = (how, value) => m[how](value);
    }
  }
  for (const name of ["all", "allSettled", "race", "any"]) {
    Promise[name] = () => {
      throw new Error("built-in");
    };
  }
  process.on("unhandledRejection", () => {});
  let step = 0;
  let state = null;
  try {
    reportAll(items).then(
      (value) => (state = { ok: true, value, step }),
      () => (state = { ok: false, step }),
    );
  } catch (e) {
    console.log("error");
    return;
  }
  await drain();
  for (let j = 0; j < q; j++) {
    const [i, how, x, y] = rows[1 + n + j];
    step = j + 1;
    const tell = tells[Number(i) - 1];
    if (tell !== undefined) {
      if (how === "both") {
        tell("ok", Number(x));
        tell("no", Number(y));
      } else tell(how, Number(x));
    }
    await drain();
  }
  if (state === null) console.log("pending");
  else if (!state.ok) console.log(`rejected ${state.step}`);
  else console.log(`ready ${state.step}\n${Array.from(state.value).join(" ") || "-"}`);
}

main();

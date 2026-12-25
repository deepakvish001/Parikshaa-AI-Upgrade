function allOrAt(items) {
  return new Promise((resolve, reject) => {
    const values = new Array(items.length);
    let left = items.length;
    if (left === 0) resolve(values);
    items.forEach((item, at) => {
      Promise.resolve(item).then(
        (value) => {
          values[at] = value;
          left -= 1;
          if (left === 0) resolve(values);
        },
        (reason) => reject({ at, reason }),
      );
    });
  });
}

const drain = () => new Promise((done) => setImmediate(done));

async function main() {
  const rows = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.trim()).filter(Boolean).map((s) => s.split(/\s+/));
  const n = Number(rows[0][0]);
  const q = Number(rows[0][1]);
  const items = [];
  const hands = [];
  for (let i = 0; i < n; i++) {
    const [kind, x] = rows[1 + i];
    if (kind === "v") {
      items.push(Number(x));
      continue;
    }
    let ok;
    let no;
    const p = new Promise((a, b) => {
      ok = a;
      no = b;
    });
    p.catch(() => {});
    hands[i] = { ok, no };
    if (kind === "f") ok(Number(x));
    if (kind === "r") no(Number(x));
    items.push(p);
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
    allOrAt(items).then(
      (value) => (state = { ok: true, value, step }),
      (error) => (state = { ok: false, error, step }),
    );
  } catch (e) {
    console.log("error");
    return;
  }
  await drain();
  for (let j = 0; j < q; j++) {
    const [i, how, x] = rows[1 + n + j];
    step = j + 1;
    const hand = hands[Number(i) - 1];
    if (hand !== undefined) hand[how](Number(x));
    await drain();
  }
  const out = [];
  if (state === null) out.push("pending");
  else if (state.ok) out.push(`ok ${state.step}`, Array.from(state.value).join(" ") || "-");
  else out.push(`fail ${state.step}`, state.error ? `${state.error.at} ${state.error.reason}` : "-");
  console.log(out.join("\n"));
}

main();

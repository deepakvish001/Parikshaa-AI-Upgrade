function firstK(items, k) {
  return new Promise((resolve, reject) => {
    const picked = [];
    const where = [];
    let got = 0;
    const failed = [];
    let count = 0;
    let over = false;
    const spare = items.length - k;
    if (k === 0) {
      resolve([]);
      return;
    }
    if (spare < 0) {
      reject(new AggregateError([]));
      return;
    }
    items.forEach((item, at) => {
      Promise.resolve(item).then(
        (value) => {
          if (over) return;
          where[at] = value;
          got += 1;
          if (got === k) {
            over = true;
            resolve(where.filter((x) => x !== undefined));
          }
        },
        (reason) => {
          if (over) return;
          failed[at] = reason;
          count += 1;
          if (count > spare) {
            over = true;
            reject(new AggregateError(failed.filter((x) => x !== undefined)));
          }
        },
      );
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

async function main() {
  const rows = require("fs").readFileSync(0, "utf8").split("\n").map((s) => s.trim()).filter(Boolean).map((s) => s.split(/\s+/));
  const n = Number(rows[0][0]);
  const q = Number(rows[0][1]);
  const k = Number(rows[0][2]);
  const items = [];
  const hands = [];
  for (let i = 0; i < n; i++) {
    const [kind, x] = rows[1 + i];
    if (kind === "v") items.push(Number(x));
    else {
      hands[i] = manual(kind, x);
      items.push(hands[i].p);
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
    firstK(items, k).then(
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
  if (state === null) {
    console.log("pending");
    return;
  }
  const list = state.ok ? state.value : state.error && state.error.errors;
  console.log(`${state.ok ? "ok" : "no"} ${state.step}`);
  console.log(Array.isArray(list) ? Array.from(list).join(" ") || "-" : "?");
}

main();

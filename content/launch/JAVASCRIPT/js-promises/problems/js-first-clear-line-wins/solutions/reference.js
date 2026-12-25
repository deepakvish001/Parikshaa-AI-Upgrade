function raceAndStop(runners) {
  return new Promise((resolve, reject) => {
    let over = false;
    const finish = (winner, settle, outcome) => {
      if (over) return;
      over = true;
      runners.forEach((runner, at) => {
        if (at === winner) return;
        try {
          runner.stop();
        } catch (e) {
          // a broken stop button must not block the others
        }
      });
      settle(outcome);
    };
    runners.forEach((runner, at) => {
      Promise.resolve(runner.job).then(
        (value) => finish(at, resolve, value),
        (reason) => finish(at, reject, reason),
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
  const runners = [];
  const hands = [];
  const stopped = [];
  for (let i = 0; i < n; i++) {
    const [kind, ...rest] = rows[1 + i];
    const broken = rest[rest.length - 1] === "1";
    let job;
    if (kind === "v") job = Number(rest[0]);
    else {
      hands[i] = manual(kind, rest[0]);
      job = hands[i].p;
    }
    runners.push({
      id: i + 1,
      job,
      stop() {
        stopped.push(this.id);
        if (broken) throw new Error("stuck");
      },
    });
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
    raceAndStop(runners).then(
      (value) => (state = { how: "ok", value, step }),
      (value) => (state = { how: "no", value, step }),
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
  console.log(state === null ? "pending" : `${state.how} ${state.step} ${state.value}`);
  console.log(`stopped ${stopped.join(" ") || "-"}`);
}

main();

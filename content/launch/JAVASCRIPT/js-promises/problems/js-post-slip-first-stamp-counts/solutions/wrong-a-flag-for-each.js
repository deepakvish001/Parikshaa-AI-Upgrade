function makeSlip() {
  let state = "empty";
  let keep;
  let send;
  const promise = new Promise((resolve, reject) => {
    keep = resolve;
    send = reject;
  });
  return {
    promise,
    resolve(x) {
      if (state !== "empty") return false;
      if (x && typeof x.then === "function") {
        state = "waiting";
        x.then(() => { state = "kept"; }, () => { state = "returned"; });
      } else {
        state = "kept";
      }
      keep(x);
      return true;
    },
    reject(r) {
      if (state === "returned") return false;
      state = "returned";
      send(r);
      return true;
    },
    state: () => state,
  };
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const drain = () => new Promise((r) => setImmediate(r));

async function main() {
  const [d, s, q] = rows[0].split(" ").map(Number);
  let events = [];
  const slips = [];
  for (let i = 1; i <= d; i++) {
    const slip = makeSlip();
    slip.promise.then(
      (v) => events.push([i, "ok", v]),
      (r) => events.push([i, "no", r]),
    );
    slips[i] = slip;
  }
  const offices = [];
  for (let j = 1; j <= s; j++) {
    const office = {};
    office.promise = new Promise((resolve, reject) => {
      office.open = resolve;
      office.shut = reject;
    });
    office.promise.catch(() => {});
    offices[j] = office;
  }
  const out = [];
  for (let k = 1; k <= q; k++) {
    const [cmd, as, bs] = rows[k].split(" ");
    const a = Number(as);
    const b = Number(bs);
    let head = "done";
    if (cmd === "yes") head = String(slips[a].resolve(b));
    else if (cmd === "no") head = String(slips[a].reject(b));
    else if (cmd === "wait") head = String(slips[a].resolve(offices[b].promise));
    else if (cmd === "open") offices[a].open(b);
    else if (cmd === "break") offices[a].shut(b);
    await drain();
    if (cmd === "ask") head = slips[a].state();
    events.sort((x, y) => x[0] - y[0]);
    out.push(head + events.map((e) => ` ${e[0]}=${e[1]}:${e[2]}`).join(""));
    events = [];
  }
  console.log(out.join("\n"));
}

main();

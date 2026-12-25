async function useMachine(take, job, give) {
  let number;
  try {
    number = await take();
    return await job(number);
  } finally {
    await give(number);
  }
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const tick = () => new Promise((r) => setImmediate(r));

async function main() {
  const out = [];
  const q = Number(rows[0]);
  for (let i = 1; i <= q; i++) {
    const [tm, tvs, jm, jvs, gm, gvs] = rows[i].split(" ");
    const tv = Number(tvs);
    const jv = Number(jvs);
    const gv = Number(gvs);
    const log = [];
    const take = () => {
      log.push("T");
      return tick().then(() => { if (tm === "bad") throw tv; return tv; });
    };
    const job = (n) => {
      log.push("J" + n);
      if (jm === "ret") { log.push("E"); return jv; }
      if (jm === "throw") { log.push("E"); throw jv; }
      return tick().then(() => { log.push("E"); if (jm === "reject") throw jv; return jv; });
    };
    const give = (n) => {
      log.push("G" + n);
      if (gm === "done") { log.push("D"); return gv; }
      if (gm === "throw") { log.push("D"); throw gv; }
      return tick().then(tick).then(() => { log.push("D"); if (gm === "reject") throw gv; return gv; });
    };
    try {
      const value = await useMachine(take, job, give);
      log.push("= ok " + value);
    } catch (e) {
      log.push("= bad " + e);
    }
    for (let k = 0; k < 4; k++) await tick();
    out.push(log.join(" "));
  }
  console.log(out.join("\n"));
}

main();

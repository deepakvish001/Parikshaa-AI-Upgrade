const rows = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
process.once("beforeExit", () => process.stdout.write(out.join("\n") + "\n"));

async function retry(task, tries, sleep, base) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await task();
    } catch (error) {
      if (error.fatal === true) throw error;
      await sleep(base * 2 ** (attempt - 1));
      if (attempt === tries) throw error;
    }
  }
}

const sleep = (ms) => {
  out.push("sleep " + ms);
  return new Promise((resolve) =>
    setImmediate(() => {
      out.push("woke");
      resolve();
    }),
  );
};

async function run() {
  const q = Number(rows[0]);
  for (let j = 1; j <= q; j++) {
    const [tries, base, codes] = rows[j].trim().split(" ");
    let calls = 0;
    const task = () => {
      const number = ++calls;
      out.push("try " + number);
      // A guard: a task is never called more often than the string allows.
      const code = codes[number - 1];
      if (code === undefined) {
        out.push("too many calls");
        return new Promise(() => {});
      }
      const error = Object.assign(new Error("error " + number), { fatal: code === "X" });
      if (code === "T") throw error;
      return new Promise((resolve, reject) => setImmediate(() => (code === "O" ? resolve("paid " + number) : reject(error))));
    };
    try {
      out.push("ok: " + (await retry(task, Number(tries), sleep, Number(base))));
    } catch (error) {
      out.push("failed: " + error.message);
    }
  }
}
run();

const rows = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
process.once("beforeExit", () => process.stdout.write(out.join("\n") + "\n"));

async function* waitingList(getPage) {
  let page = await getPage(0);
  for (let i = 1; page; i++) {
    const following = page.more ? getPage(i) : null;
    yield* page.names;
    page = following && (await following);
  }
}

const p = Number(rows[0]);
const pages = [];
for (let i = 1; i <= p; i++) pages.push(rows[i].trim().split(" ").slice(1));
const limits = rows[p + 2].trim().split(" ").map(Number);

function getPage(i) {
  out.push("fetch " + i);
  return new Promise((resolve, reject) =>
    setImmediate(() => {
      if (i < 0 || i >= p) reject(new Error("no such page"));
      else resolve({ names: pages[i].slice(), more: i < p - 1 });
    }),
  );
}

async function run() {
  for (const k of limits) {
    let seen = 0;
    try {
      const list = waitingList(getPage);
      if (k > 0) {
        for await (const name of list) {
          out.push("call " + name);
          if (++seen === k) break;
        }
      }
    } catch (error) {
      out.push("crashed");
    }
    out.push("seen: " + seen);
  }
}
run();

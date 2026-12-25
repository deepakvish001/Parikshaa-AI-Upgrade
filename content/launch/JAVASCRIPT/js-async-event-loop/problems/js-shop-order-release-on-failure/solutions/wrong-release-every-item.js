const rows = require("fs").readFileSync(0, "utf8").split("\n");
const out = [];
process.once("beforeExit", () => process.stdout.write(out.join("\n") + "\n"));

async function placeOrder(items, shop) {
  const held = [];
  try {
    for (const item of items) {
      await shop.hold(item);
      held.push(item);
    }
    await shop.pay(items.length);
    return "ok";
  } catch (error) {
    for (const item of [...items].reverse()) await shop.release(item);
    return `failed: ${error.message}`;
  }
}

const [m, q] = rows[0].split(" ").map(Number);
const stock = new Map();
for (let i = 1; i <= m; i++) {
  const [name, count] = rows[i].split(" ");
  stock.set(name, Number(count));
}
const later = (job) =>
  new Promise((resolve, reject) =>
    setImmediate(() => {
      try {
        resolve(job());
      } catch (error) {
        reject(error);
      }
    }),
  );

async function run() {
  for (let i = 0; i < q; i++) {
    const [declined, , ...items] = rows[m + 1 + i].trim().split(" ");
    const shop = {
      hold: (item) =>
        later(() => {
          if (stock.get(item) === 0) {
            out.push("no " + item);
            throw new Error("out of " + item);
          }
          stock.set(item, stock.get(item) - 1);
          out.push("held " + item);
        }),
      release: (item) =>
        later(() => {
          stock.set(item, stock.get(item) + 1);
          out.push("released " + item);
        }),
      pay: (count) =>
        later(() => {
          if (declined === "1") {
            out.push("declined");
            throw new Error("card declined");
          }
          out.push("paid " + count);
        }),
    };
    try {
      out.push("result: " + (await placeOrder(items, shop)));
    } catch (error) {
      out.push("result: crashed");
    }
  }
  // Let anything still running finish before the stock is read.
  for (let i = 0; i < 100; i++) await later(() => {});
  out.push(["stock:", ...stock.values()].join(" "));
}
run();

function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (error, ...results) => {
        if (error !== null && error !== undefined) reject(error);
        else resolve(results.length > 1 ? results : results[0]);
      });
    });
  };
}

const rows = require("fs").readFileSync(0, "utf8").split("\n");

function machine(...all) {
  const done = all.pop();
  const [order, ...nums] = all;
  const total = nums.reduce((s, x) => s + x, 0);
  if (order.job === "throw") throw nums[0];
  const rate = order.job === "bill" ? this.rate : 1;
  const answer = () => {
    if (order.job === "sum") done(null, total);
    else if (order.job === "pair") done(null, total, nums.length);
    else if (order.job === "bill") done(null, total * rate);
    else if (order.job === "none") done(null);
    else if (order.job === "fail") done(nums[0], 99);
    else if (order.job === "blank") done(undefined, total);
    else {
      done(null, total);
      done(9);
    }
  };
  if (order.when === "now") answer();
  else setImmediate(answer);
}

function main() {
  const [c, q] = rows[0].split(" ").map(Number);
  const counters = rows[1].split(" ").map((x) => ({ rate: Number(x) }));
  const wrapped = promisify(machine);
  const out = new Array(q).fill("no answer");
  const show = (v) => (v === undefined ? "none" : JSON.stringify(v));
  for (let i = 0; i < q; i++) {
    const p = rows[i + 2].split(" ");
    const counter = counters[Number(p[0]) - 1];
    const order = { when: p[1], job: p[2] };
    try {
      wrapped.call(counter, order, ...p.slice(4).map(Number)).then(
        (v) => { out[i] = "ok " + show(v); },
        (e) => { out[i] = "err " + (e instanceof Error ? e.name : e); },
      );
    } catch (e) {
      out[i] = "crashed";
    }
  }
  process.on("exit", () => console.log(out.join("\n")));
}

main();

const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function onlyEmpty(error, next) {
  if (error.code !== "empty") throw Object.assign(new Error(error.message), { code: error.code });
  return next();
}

function serveQueue(rolls, counter, tiffin) {
  const served = [];
  let queue = Promise.resolve();
  for (const roll of rolls) {
    queue = queue
      .then(() =>
        counter(roll)
          .then((price) => `${roll} counter ${price}`)
          .catch((error) =>
            onlyEmpty(error, () =>
              tiffin(roll)
                .then((price) => `${roll} tiffin ${price}`)
                .catch((again) => onlyEmpty(again, () => `${roll} none 0`))
            )
          )
      )
      .then((line) => {
        served.push(line);
      });
  }
  return queue.then(() => served);
}

const q = Number(words[0]);
const rolls = [];
const plan = new Map();
for (let i = 0; i < q; i++) {
  const [roll, a, p, b, r] = words.slice(1 + 5 * i, 6 + 5 * i);
  rolls.push(Number(roll));
  plan.set(Number(roll), { C: [a, Number(p)], T: [b, Number(r)] });
}

const calls = [];
let pending = 0;
let rushed = false;
let fatal = null;

function place(mark, roll) {
  calls.push(mark + roll);
  if (pending > 0) rushed = true;
  pending++;
  const [result, price] = plan.get(roll)[mark];
  return new Promise((resolve, reject) => {
    setImmediate(() => {
      pending--;
      if (result === "ok") return resolve(price);
      const error = new Error(result);
      error.code = result;
      if (result !== "empty") fatal = error;
      reject(error);
    });
  });
}

function report(rest) {
  setImmediate(() => {
    const out = [["calls", ...calls].join(" "), ...rest];
    if (rushed) out.push("rushed: a call was made while another was pending");
    console.log(out.join("\n"));
  });
}

serveQueue(rolls.slice(), (roll) => place("C", roll), (roll) => place("T", roll)).then(
  (served) => report(served),
  (error) => report([error === fatal ? "stopped " + error.code : "a different error came out"])
);

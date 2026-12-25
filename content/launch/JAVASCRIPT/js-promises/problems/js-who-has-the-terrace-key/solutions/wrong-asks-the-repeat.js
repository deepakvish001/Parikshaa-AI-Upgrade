const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function findKey(ask, start) {
  const seen = new Set();
  function step(roll) {
    return ask(roll).then((next) => {
      if (seen.has(roll)) return -1;
      seen.add(roll);
      if (next === 0) return roll;
      return step(next);
    });
  }
  return step(start);
}

const n = data[0];
const start = data[1];
const says = [0, ...data.slice(2, 2 + n)];
const asked = [];

function ask(roll) {
  asked.push(roll);
  return Promise.resolve().then(() => says[roll]);
}

findKey(ask, start).then((holder) => {
  console.log("asked " + asked.join(" ") + "\n" + (holder === -1 ? "lost" : "holder " + holder));
});

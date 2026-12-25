const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Write findKey here: it returns a promise of the holder's roll, or of -1.
function findKey(ask, start) {
  return Promise.resolve(-1);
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

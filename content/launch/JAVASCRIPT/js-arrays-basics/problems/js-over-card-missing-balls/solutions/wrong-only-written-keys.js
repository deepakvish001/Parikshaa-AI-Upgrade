function overCard(card) {
  return Object.keys(card).filter((k) => k !== "length").map((k) => card[k]);
}

const t = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const card = { length: t[0] };
for (let i = 0; i < t[1]; i++) card[t[2 + 2 * i] - 1] = t[3 + 2 * i];
const res = overCard(card);
console.log(Array.isArray(res) ? res.length + "\n" + res.join(" ") : "not an array");

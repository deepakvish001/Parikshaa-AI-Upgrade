// 1 night: count the trays, take 1 from every tray, drop empty trays, add 1 tray of size count.
// The state is the tray sizes sorted from big to small; its Map key is the sizes joined by ",".
// k reaches 10^18, past 2^53, so k and the jump arithmetic are BigInt. The number of states is
// small, so the final index fits in a Number again.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];

function nextNight(trays) {
  const count = trays.length;
  const nw = [];
  for (const v of trays) if (v > 1) nw.push(v - 1);
  nw.push(count);
  nw.sort((a, b) => b - a);
  return nw;
}

for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const k = BigInt(data[pos++]);
  let state = [];
  for (let i = 0; i < n; i++) state.push(Number(data[pos++]));
  state.sort((a, b) => b - a);
  const first = new Map();
  const states = [];
  while (BigInt(states.length) <= k && !first.has(state.join(","))) {
    first.set(state.join(","), states.length);
    states.push(state);
    state = nextNight(state);
  }
  let idx;
  if (k < BigInt(states.length)) idx = Number(k);
  else {
    const mu = BigInt(first.get(state.join(",")));
    const lam = BigInt(states.length) - mu;
    idx = Number(mu + (k - mu) % lam);
  }
  out.push(states[idx].join(" "));
}
process.stdout.write(out.join("\n") + "\n");

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Players 1..n sit in a circle: a circular doubly linked list in two arrays.
// score[p] is player p's score. Returns the round in which each player left (0 = never).
function knockoutRounds(n, score) {
  const nxt = new Int32Array(n + 1);
  const prv = new Int32Array(n + 1);
  for (let p = 1; p <= n; p++) {
    nxt[p] = (p % n) + 1;
    prv[p] = ((p - 2 + n) % n) + 1;
  }
  const gone = new Int32Array(n + 1);
  const seen = new Int32Array(n + 1);
  let alive = n;
  let cand = [];
  for (let p = 1; p <= n; p++) cand.push(p);
  let rnd = 0;
  while (alive >= 3 && cand.length > 0) {
    rnd++;
    const losers = [];
    for (const p of cand) {
      if (gone[p] || seen[p] === rnd) continue;
      seen[p] = rnd;
      if (score[p] < score[prv[p]] && score[p] < score[nxt[p]]) losers.push(p);
    }
    // Two neighbours can never both lose, so unlinking one by one is safe.
    cand = [];
    for (const p of losers) {
      gone[p] = rnd;
      const left = prv[p];
      const right = nxt[p];
      nxt[left] = right;
      prv[right] = left;
      alive--;
      cand.push(left, right);
    }
  }
  return Array.from(gone.subarray(1));
}

const t = data[0];
let pos = 1;
const out = [];
for (let i = 0; i < t; i++) {
  const n = data[pos];
  const score = [0].concat(data.slice(pos + 1, pos + 1 + n));
  pos += 1 + n;
  out.push(knockoutRounds(n, score).join(" "));
}
process.stdout.write(out.join("\n") + "\n");

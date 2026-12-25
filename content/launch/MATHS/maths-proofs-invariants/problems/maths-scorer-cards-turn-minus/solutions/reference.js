const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// card holds n numbers. Return [picks, finalRow].
function settleCards(n, card) {
  const head = [];
  let s = 0;
  for (let i = 0; i + 1 < n; i++) {
    s += card[i];
    head.push(s);
  }
  const whole = s + card[n - 1];
  const all = Float64Array.from([...head, ...head.map((p) => 0 - p)]).sort();
  const values = [];
  for (const v of all) if (!values.length || values[values.length - 1] !== v) values.push(v);
  const m = values.length;
  const rank = new Map(values.map((v, i) => [v, i + 1]));
  const tree = new Int32Array(m + 1);
  const below = (i) => {
    let found = 0;
    for (; i > 0; i &= i - 1) found += tree[i];
    return found;
  };
  let picks = 0;
  head.forEach((p, seen) => {
    const bigger = seen - below(rank.get(p));
    const cancel = below(rank.get(0 - p) - 1);
    picks += bigger + cancel + (p < 0 ? 1 : 0);
    for (let i = rank.get(p); i <= m; i += i & -i) tree[i]++;
  });
  const row = [];
  let before = 0;
  for (const size of Float64Array.from(head, Math.abs).sort()) {
    row.push(size - before);
    before = size;
  }
  row.push(whole - before);
  return [picks, row];
}

const [picks, row] = settleCards(data[0], data.slice(1));
console.log(picks);
console.log(row.join(" "));

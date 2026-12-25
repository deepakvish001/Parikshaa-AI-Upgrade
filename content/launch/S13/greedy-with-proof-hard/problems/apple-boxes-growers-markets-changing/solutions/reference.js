const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// changes holds [t, x] as in the input, x from 1. Return the q + 1 answers.
function mostBoxes(w, growers, markets, changes) {
  const n = growers.length;
  const upto = new Int32Array(100002); // upto[v]: how many growers have at most v boxes
  let base = 0;
  for (const r of growers) {
    upto[r]++;
    base += r;
  }
  for (let v = 1; v < upto.length; v++) upto[v] += upto[v - 1];
  let size = 1;
  while (size < n + 1) size *= 2;
  // The bound for i is base plus step[0..i].
  const step = new Float64Array(2 * size);
  const low = new Float64Array(2 * size);
  const full = new Float64Array(n + 2);
  for (const c of markets) {
    const k = Math.floor(c / w);
    if (k >= n) {
      full[n]++;
    } else {
      full[k]++;
      step[size + k + 1] += c % w;
    }
  }
  const sorted = growers.slice().sort((a, b) => b - a);
  for (let i = n; i >= 1; i--) {
    full[i] += full[i + 1];
    step[size + i] += full[i] * w - sorted[i - 1];
  }
  const pull = (x) => {
    step[x] = step[2 * x] + step[2 * x + 1];
    low[x] = Math.min(low[2 * x], step[2 * x] + low[2 * x + 1]);
  };
  for (let x = size; x < 2 * size; x++) low[x] = step[x];
  for (let x = size - 1; x > 0; x--) pull(x);
  const answers = [base + low[1]];
  for (const [t, number] of changes) {
    const x = number - 1;
    let place;
    let more;
    if (t === 1) {
      const v = growers[x]++;
      place = n - upto[v] + 1; // the last of the equal ones, counted from the largest
      upto[v]--;
      base++;
      more = -1;
    } else if (t === 2) {
      const v = growers[x]--;
      place = n - upto[v - 1];
      upto[v - 1]++;
      base--;
      more = 1;
    } else if (t === 3) {
      place = Math.floor(markets[x]++ / w) + 1;
      more = 1;
    } else {
      place = Math.ceil(markets[x]-- / w);
      more = -1;
    }
    if (place <= n) {
      let y = size + place;
      step[y] += more;
      low[y] += more;
      for (y >>= 1; y > 0; y >>= 1) pull(y);
    }
    answers.push(base + low[1]);
  }
  return answers;
}

const [n, m, q, w] = data;
const changes = [];
for (let i = 0; i < q; i++) changes.push([data[4 + n + m + 2 * i], data[5 + n + m + 2 * i]]);
console.log(mostBoxes(w, data.slice(4, 4 + n), data.slice(4 + n, 4 + n + m), changes).join("\n"));

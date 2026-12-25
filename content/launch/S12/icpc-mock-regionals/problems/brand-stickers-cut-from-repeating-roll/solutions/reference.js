const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// N is a BigInt. Return, as a BigInt, how many copies of t are cut.
function countCuts(s, t, N) {
  const n = s.length;
  const m = t.length;
  const fail = new Int32Array(m);
  for (let i = 1, k = 0; i < m; i++) {
    while (k && t[i] !== t[k]) k = fail[k - 1];
    if (t[i] === t[k]) k++;
    fail[i] = k;
  }
  const starts = new Uint8Array(n);
  let any = false;
  for (let i = 0, k = 0; i < n + m - 1; i++) {
    const letter = s[i % n];
    while (k && letter !== t[k]) k = fail[k - 1];
    if (letter === t[k]) k++;
    if (k === m) {
      starts[(i - m + 1) % n] = 1;
      any = true;
      k = fail[k - 1];
    }
  }
  if (!any) return 0n;
  const step = new Array(n);
  for (let i = 2 * n - 1, nearest = 0; i >= 0; i--) {
    if (starts[i % n]) nearest = i;
    if (i < n) step[i] = BigInt(nearest - i + m);
  }
  const size = BigInt(n);
  const seen = new Array(n).fill(null);
  let pos = 0n;
  let done = 0n;
  while (pos + step[Number(pos % size)] <= N) {
    const place = Number(pos % size);
    if (seen[place]) {
      const lap = pos - seen[place][0];
      const gain = done - seen[place][1];
      const rounds = (N - pos) / lap;
      pos += rounds * lap;
      done += rounds * gain;
      break;
    }
    seen[place] = [pos, done];
    pos += step[place];
    done++;
  }
  while (pos + step[Number(pos % size)] <= N) {
    pos += step[Number(pos % size)];
    done++;
  }
  return done;
}

console.log(String(countCuts(data[0], data[1], BigInt(data[2]))));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 2147483647;

function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// events holds [kind, x, y, z]. Return the answers of the kind 2 events.
function signAnswers(n, sign, events) {
  const base = 1000003 + Math.floor(Math.random() * 100000000);
  const power = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) power[i] = mulMod(power[i - 1], base);
  const step = new Int32Array(n + 2);
  const plain = new Float64Array(n + 1);
  const hashed = new Float64Array(n + 1);
  const change = (i, amount) => {
    const fresh = (((step[i] + amount) % 26) + 26) % 26;
    const delta = fresh - step[i];
    step[i] = fresh;
    const weighted = (delta * power[i]) % MOD;
    for (; i <= n; i += i & -i) {
      plain[i] += delta;
      hashed[i] += weighted;
    }
  };
  const total = (tree, i) => {
    let result = 0;
    for (; i > 0; i &= i - 1) result += tree[i];
    return result;
  };
  let before = 0;
  for (let i = 1; i <= n; i++) {
    const code = sign.charCodeAt(i - 1) - 97;
    change(i, code - before);
    before = code;
  }
  const answers = [];
  for (const [kind, x, y, z] of events) {
    if (kind === 1) {
      change(x, z);
      if (y < n) change(y + 1, -z);
    } else {
      const first = (((total(hashed, x + z - 1) - total(hashed, x)) % MOD) + MOD) % MOD;
      const second = (((total(hashed, y + z - 1) - total(hashed, y)) % MOD) + MOD) % MOD;
      let result = 0;
      if (mulMod(first, power[y]) === mulMod(second, power[x]))
        result = (total(plain, x) - total(plain, y)) % 26 === 0 ? 2 : 1;
      answers.push(result);
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(3 + 4 * i, 7 + 4 * i).map(Number));
console.log(signAnswers(n, data[2], events).join("\n"));

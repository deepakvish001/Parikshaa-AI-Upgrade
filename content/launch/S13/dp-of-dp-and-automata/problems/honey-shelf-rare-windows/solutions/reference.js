const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

function rareWindows(n, m, k) {
  // a * b % MOD without passing 2^53
  const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
  const fits = (name, p) => {
    for (let i = 0; i + p < m; i++) if (name[i] !== name[i + p]) return false;
    return true;
  };
  // places with the same number must hold the same kind; the key is the set of shifts
  const names = new Map([[0, Array.from({ length: m }, (_, i) => i)]]);
  for (const name of names.values()) {
    for (let p = 1; p < m; p++) {
      if (fits(name, p)) continue;
      let more = name;
      for (let i = 0; i + p < m; i++) {
        const a = Math.min(more[i], more[i + p]);
        const b = Math.max(more[i], more[i + p]);
        if (a !== b) more = more.map((x) => (x === b ? a : x));
      }
      let bits = 0;
      for (let q = 1; q < m; q++) if (fits(more, q)) bits |= 1 << q;
      if (!names.has(bits)) names.set(bits, more);
    }
  }

  // patterns whose shifts are exactly this set: take away the larger sets
  const all = [...names].map(([bits, name]) => {
    const shifts = [];
    for (let p = 1; p < m; p++) if ((bits >> p) & 1) shifts.push(p);
    return { bits, name, shifts, patterns: 0 };
  });
  all.sort((x, y) => y.shifts.length - x.shifts.length);
  all.forEach((group, g) => {
    let amount = 1;
    group.name.forEach((x, i) => {
      if (x === i) amount = mul(amount, k);
    });
    for (let h = 0; h < g; h++) {
      if ((all[h].bits & group.bits) === group.bits) amount = (amount + MOD - all[h].patterns) % MOD;
    }
    group.patterns = amount;
  });

  const last = n - m;
  let answer = 0;
  for (const { shifts, patterns } of all) {
    // before[i]: rows of i jars after which the pattern can stand without having appeared
    const before = new Array(last + 1).fill(0);
    let carried = 0; // before[i-1] and the terms of its shifts
    for (let i = 0; i <= last; i++) {
      let back = 0;
      for (const p of shifts) {
        if (p > i) break;
        back += before[i - p];
      }
      back %= MOD;
      let value = mul(k, carried) + MOD - back;
      if (i === 0) value++;
      if (i >= m) value += MOD - before[i - m];
      before[i] = value % MOD;
      carried = (before[i] + back) % MOD;
    }
    let once = 0;
    for (let i = 0; i <= last; i++) once = (once + mul(before[i], before[last - i])) % MOD;
    answer = (answer + mul(patterns, once)) % MOD;
  }
  return answer;
}

console.log(rareWindows(data[0], data[1], data[2]));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
const choose = [];

function mulmod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function ways(places, left) {
  const f = new Array(places + 1).fill(0);
  f[0] = 1;
  for (const cap of left) {
    for (let have = places; have > 0; have--) {
      let total = f[have];
      for (let j = 1; j <= Math.min(cap, have); j++) total = (total + mulmod(f[have - j], choose[have][j])) % MOD;
      f[have] = total;
    }
  }
  return f;
}

// n is N as a string, stock has 10 values. Return the count modulo 1000000007.
function countSettable(n, stock) {
  const length = n.length;
  for (let i = 0; i <= length; i++) {
    choose[i] = [1];
    for (let j = 1; j <= i; j++) choose[i][j] = (choose[i - 1][j - 1] + (choose[i - 1][j] || 0)) % MOD;
  }
  const left = stock.slice();
  let answer = 0;
  for (let first = 1; first <= 9; first++) {
    if (left[first] === 0) continue;
    left[first]--;
    const f = ways(length - 1, left);
    for (let m = 0; m < length - 1; m++) answer = (answer + f[m]) % MOD;
    left[first]++;
  }
  let alive = true;
  for (let i = 0; i < length; i++) {
    const here = n.charCodeAt(i) - 48;
    for (let d = i === 0 ? 1 : 0; d < here; d++) {
      if (left[d] > 0) {
        left[d]--;
        answer += ways(length - 1 - i, left)[length - 1 - i];
        left[d]++;
      }
    }
    answer %= MOD;
    if (left[here] === 0) {
      alive = false;
      break;
    }
    left[here]--;
  }
  if (alive) answer++;
  return answer % MOD;
}

console.log(String(countSettable(data[0], data.slice(1, 11).map(Number))));

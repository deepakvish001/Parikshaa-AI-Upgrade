const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 998244353;
const HALF = (MOD + 1) / 2;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// requests[i] is [l, r]. Return the sum of the yields of all lists, modulo 998244353.
function totalOverLists(requests) {
  requests.sort((a, b) => a[1] - b[1]);
  const ends = [];
  for (const [, r] of requests) if (ends[ends.length - 1] !== r) ends.push(r);
  let size = 1;
  let depth = 0;
  while (size < ends.length + 1) {
    size *= 2;
    depth++;
  }
  const total = new Array(2 * size).fill(0);
  const lazy = new Array(2 * size).fill(1);
  for (let node = size; node >= 1; node >>= 1) total[node] = 1;
  const apply = (node, f) => {
    total[node] = mul(total[node], f);
    lazy[node] = mul(lazy[node], f);
  };
  const push = (node) => {
    if (lazy[node] === 1) return;
    apply(2 * node, lazy[node]);
    apply(2 * node + 1, lazy[node]);
    lazy[node] = 1;
  };
  const lower = (value) => {
    let low = 0;
    let high = ends.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (ends[mid] < value) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  let answer = 0;
  for (const [l, r] of requests) {
    let leaf = size + lower(l);
    let node = 1;
    let taken = 0;
    for (let shift = depth - 1; shift >= 0; shift--) {
      push(node);
      node = leaf >> shift;
      if (node & 1) {
        taken += total[node - 1];
        apply(node - 1, HALF);
      }
    }
    taken = (taken + total[leaf]) % MOD;
    total[leaf] = mul(total[leaf], HALF);
    for (node = leaf >> 1; node > 0; node >>= 1) total[node] = (total[2 * node] + total[2 * node + 1]) % MOD;
    answer = (answer + taken) % MOD;
    const value = mul(taken, HALF);
    leaf = size + lower(r) + 1;
    node = 1;
    for (let shift = depth - 1; shift >= 0; shift--) {
      total[node] = (total[node] + value) % MOD;
      push(node);
      node = leaf >> shift;
    }
    total[leaf] = (total[leaf] + value) % MOD;
  }
  for (let i = 1; i < requests.length; i++) answer = (answer * 2) % MOD;
  return answer;
}

const requests = [];
for (let i = 1; i + 1 < data.length; i += 2) requests.push([data[i], data[i + 1]]);
console.log(totalOverLists(requests));

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minMinutes(n, k, a) {
  let total = 0;
  let small = a[0];
  let big = a[0];
  for (const x of a) {
    total += x;
    if (x < small) small = x;
    if (x > big) big = x;
  }
  if (k === n) return small === big ? 0 : -1;
  let g = n;
  let other = k;
  while (other !== 0) [g, other] = [other, g % other];
  if (total % g !== 0) return -1;
  const step = BigInt(k / g);
  let r0 = step;
  let r1 = BigInt(n / g) % step;
  let x0 = 0n;
  let x1 = 1n;
  while (r1 !== 0n) {
    const q = r0 / r1;
    [r0, r1] = [r1, r0 - q * r1];
    [x0, x1] = [x1, x0 - q * x1];
  }
  const rest = (BigInt(total / g) * (((x0 % step) + step) % step)) % step;
  const low = BigInt(Math.max(big, Math.ceil((total - k * small) / (n - k))));
  const target = low + ((((rest - low) % step) + step) % step);
  return (BigInt(n) * target - BigInt(total)) / BigInt(k);
}

console.log(String(minMinutes(data[0], data[1], data.slice(2))));

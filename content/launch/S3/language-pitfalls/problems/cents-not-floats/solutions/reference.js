// Money in paise. A balance reaches 10^17 paise, past 2^53, so a Number is not exact there:
// every amount and balance is a BigInt. A Map with BigInt keys compares them by value.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function toPaise(t) {
  const neg = t[0] === "-";
  if (neg) t = t.slice(1);
  const dot = t.indexOf(".");
  const whole = dot < 0 ? t : t.slice(0, dot);
  const frac = dot < 0 ? "" : t.slice(dot + 1);
  const v = BigInt(whole) * 100n + BigInt((frac + "00").slice(0, 2));
  return neg ? -v : v;
}

function show(p) {
  const sign = p < 0n ? "-" : "";
  const a = p < 0n ? -p : p;
  return sign + String(a / 100n) + "." + String(a % 100n).padStart(2, "0");
}

let p = 0;
const n = Number(data[p++]), q = Number(data[p++]);
const pre = new Array(n + 1);
pre[0] = 0n;
const seen = new Map();
for (let i = 1; i <= n; i++) {
  pre[i] = pre[i - 1] + toPaise(data[p++]);
  seen.set(pre[i], (seen.get(pre[i]) || 0) + 1);
}
const out = [];
for (let k = 0; k < q; k++) {
  const type = data[p++];
  if (type === "1") {
    const l = Number(data[p++]), r = Number(data[p++]);
    out.push(show(pre[r] - pre[l - 1]));
  } else {
    out.push(String(seen.get(toPaise(data[p++])) || 0));
  }
}
process.stdout.write(out.join("\n") + "\n");

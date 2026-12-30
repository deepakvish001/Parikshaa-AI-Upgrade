const MONTH = 2592000;

class Platform {
  constructor(plans, grace) {
    Object.assign(this, { plans, grace });
    this.accounts = new Map();
    this.keys = new Map(); // name: { account, end }, in the order made; end is the first second it does not work
  }

  open(account, plan) {
    this.accounts.set(account, { choices: [[0, plan]], seen: new Set(), minute: -1, calls: 0, units: new Map() });
  }

  change(now, account, plan) {
    this.accounts.get(account).choices.push([Math.floor(now / MONTH) + 1, plan]);
  }

  plan(account, month) {
    return this.plans[account.choices.filter(([first]) => first <= month).at(-1)[1]];
  }

  makeKey(now, account) {
    const key = `k${this.keys.size + 1}`;
    this.keys.set(key, { account, end: Infinity });
    return key;
  }

  replace(now, key) {
    const old = this.keys.get(key);
    if (old === undefined || old.end !== Infinity) return null;
    old.end = now + this.grace;
    return this.makeKey(now, old.account);
  }

  call(now, key, request, units) {
    const found = this.keys.get(key);
    if (found === undefined || now >= found.end) return "bad key";
    const account = this.accounts.get(found.account);
    if (account.seen.has(request)) return "ok";
    const [minute, month] = [Math.floor(now / 60), Math.floor(now / MONTH)];
    if (account.minute !== minute) Object.assign(account, { minute, calls: 0 });
    if (account.calls >= this.plan(account, month).rate) return "slow down";
    account.calls += 1;
    account.seen.add(request);
    if (!account.units.has(month)) account.units.set(month, new Map());
    const byKey = account.units.get(month);
    byKey.set(key, (byKey.get(key) ?? 0) + units);
    return "ok";
  }

  /** Money is BigInt here: units × price goes far beyond 2^53. */
  bill(name, month) {
    const account = this.accounts.get(name);
    const { fee, free, price } = this.plan(account, month);
    const byKey = account.units.get(month) ?? new Map();
    const used = [...byKey.values()].reduce((a, b) => a + b, 0);
    const charge = (BigInt(Math.max(0, used - free)) * BigInt(price) + 999n) / 1000n;
    const lines = [...this.keys.keys()].filter((key) => byKey.has(key)).map((key) => {
      const share = charge * BigInt(byKey.get(key));
      return { key, amount: share / BigInt(used), lost: share % BigInt(used) };
    });
    const missing = Number(lines.reduce((left, line) => left - line.amount, charge));
    const byLoss = [...lines].sort((a, b) => Number(b.lost - a.lost));
    for (const line of byLoss.slice(0, missing)) line.amount += 1n;
    return [BigInt(fee) + charge, lines.map(({ key, amount }) => [key, amount])];
  }
}

// ---- The program around your class: it plays the customers, who repeat calls when an answer is lost. ----
function main() {
  const [, first, ...calls] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const { plans, grace } = JSON.parse(first);
  const platform = new Platform(plans, grace);
  const out = [];
  for (const call of calls) {
    const [kind, ...w] = call.split(" ").map((x) => (/^\d+$/.test(x) ? Number(x) : x));
    if (kind === "make_key") out.push(platform.makeKey(...w));
    else if (kind === "replace") out.push(platform.replace(...w) ?? "no key");
    else if (kind === "call") out.push(`${w[2]} ${platform.call(...w)}`);
    else if (kind === "bill") {
      const [total, lines] = platform.bill(...w);
      out.push([w[0], "total", total, ...lines.map(([key, amount]) => `${key}=${amount}`)].join(" "));
    } else platform[kind](...w);
  }
  if (out.length > 0) console.log(out.join("\n"));
}

main();

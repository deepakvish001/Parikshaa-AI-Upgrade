const MONTH = 2592000;

class Platform {
  constructor(plans, grace) {
    Object.assign(this, { plans, grace });
  }

  open(account, plan) {
    // TODO
  }

  change(now, account, plan) {
  }

  makeKey(now, account) {
    return "k1";
  }

  replace(now, key) {
    return null;
  }

  call(now, key, request, units) {
    return "bad key";
  }

  bill(account, month) {
    return [0, []];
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

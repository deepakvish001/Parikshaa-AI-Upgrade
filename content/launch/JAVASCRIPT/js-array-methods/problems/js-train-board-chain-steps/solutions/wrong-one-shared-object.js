const data = require("fs").readFileSync(0, "utf8").split("\n");

function chain(items) {
  let own = items.slice();
  return {
    where(test) { own = own.filter((item, index) => test(item, index)); return this; },
    change(fn) { own = own.map((item, index) => fn(item, index)); return this; },
    sortedBy(key) { own = own.slice().sort((a, b) => key(a) - key(b)); return this; },
    first(k) { own = own.slice(0, k); return this; },
    list() { return own.slice(); },
  };
}

const n = Number(data[0]);
const trains = [];
for (let i = 1; i <= n; i++) {
  const [name, platform, delay] = data[i].trim().split(" ");
  trains.push({ name, platform: Number(platform), delay: Number(delay) });
}
const views = [chain(trains)];
const q = Number(data[n + 1]);
const out = [];
for (let i = 0; i < q; i++) {
  const [op, p, arg] = data[n + 2 + i].trim().split(" ");
  const view = views[Number(p)];
  const x = Number(arg);
  if (op === "show") {
    const got = view.list();
    out.push(got.map((t) => t.name + "/" + t.platform + "/" + t.delay).join(" ") || "empty");
    got.reverse();
    got.push({ name: "ghost", platform: 0, delay: 0 });
  } else if (op === "late") {
    views.push(view.where((t) => t.delay >= x));
  } else if (op === "half") {
    views.push(view.where((t, index) => index % 2 === x));
  } else if (op === "add") {
    views.push(view.change((t, index) => ({ name: t.name, platform: t.platform, delay: t.delay + x + index })));
  } else if (op === "sort") {
    views.push(view.sortedBy((t) => t[arg]));
  } else {
    views.push(view.first(x));
  }
}
console.log(out.join("\n"));

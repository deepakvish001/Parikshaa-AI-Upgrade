function changeStop(routes, r, s, name) {
  if (routes[r].stops[s] === name) return routes;
  const stops = [...routes[r].stops];
  stops[s] = name;
  const next = [...routes];
  next[r] = { ...routes[r], stops };
  return next;
}

const t = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const m = Number(t[p++]);
const first = [];
for (let i = 0; i < m; i++) {
  const no = t[p++], k = Number(t[p++]);
  first.push({ no, stops: t.slice(p, p + k) });
  p += k;
}
const versions = [first];
const out = [];
const q = Number(t[p++]);
for (let i = 0; i < q; i++) {
  const base = versions[Number(t[p])], r = Number(t[p + 1]) - 1, s = Number(t[p + 2]) - 1;
  const next = changeStop(base, r, s, t[p + 3]);
  p += 4;
  out.push((next === base ? "same " : "new ") + base.filter((route, j) => next[j] === route).length);
  versions.push(next);
}
for (const version of versions) for (const route of version) out.push(route.no + ": " + route.stops.join(" "));
console.log(out.join("\n"));

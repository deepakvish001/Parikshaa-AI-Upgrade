import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, k, kind = A[0], A[1], A[2], A[3]
names = ["late", "cold", "missing", "wrong_item", "spilt", "payment", "rider", "unsafe_food", "refund", "coupon", "address", "app"]
names += ["kind_%02d" % i for i in range(18)]
print(t)
for _ in range(t):
    use = rng.sample(names[:max(k + 2, 4)], k if kind == "big" else rng.randint(0, k))
    results = {}
    for name in use:
        of = rng.choice([10, 20, 40, 50, 100, 200, 200, 400]) if kind != "wide" else rng.randint(1, 100000)
        if rng.random() < 0.08:
            of = 0
        old = rng.randint(of * 7 // 10, of)
        new = min(of, max(0, old + rng.randint(-of // 20 - 1, of // 20 + 1)))
        results[name] = {"of": of, "old": old, "new": new}
    pool = [n for n in names[:max(k + 2, 4)]]
    gates = []
    picks = rng.sample(pool, min(len(pool), rng.randint(0, 4)))
    if rng.random() < 0.6 or not picks:
        picks.append("all")
    if rng.random() < 0.6:
        picks.append("each")
    rng.shuffle(picks)
    whole = {x: sum(r[x] for r in results.values()) for x in ("of", "old", "new")}
    for p in picks:
        row = whole if p == "all" else results.get(p, whole)
        g = {"kind": p}
        if rng.random() < 0.8:
            g["floor"] = rng.randint(70, 100)
            if kind == "line" and row["of"]:
                g["floor"] = min(100, row["new"] * 100 // row["of"] + rng.choice([0, 0, 1]))
        if rng.random() < 0.6 or "floor" not in g:
            g["drop"] = rng.randint(0, 5)
            if kind == "line" and row["of"] and row["old"] > row["new"]:
                g["drop"] = (row["old"] - row["new"]) * 100 // row["of"]
        gates.append(g)
    print(json.dumps({"results": results, "gates": gates}))

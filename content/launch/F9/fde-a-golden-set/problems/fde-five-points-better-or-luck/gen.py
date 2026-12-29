import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
t, n, kind = A[1], A[2], A[3]
names = ["pest", "disease", "water", "price", "seed", "weather"]
print(t)
for c in range(t):
    use = rng.sample(names, rng.randint(1, 4))
    m = n if kind == "full" else rng.choice([6, 8, 14, 18, 23, 30, 38, 48, 62, 78]) if kind == "round" else rng.randint(1, n)
    rows = []
    old = {k: rng.choice([0, 0.4, 0.7, 0.9, 1]) for k in use}
    flip = {k: rng.choice([0, 0.05, 0.2, 0.6] if kind != "swap" else [0.4, 0.8]) for k in use}
    for i in range(m):
        k = use[0] if rng.random() < 0.4 else rng.choice(use)
        a = rng.random() < old[k]
        b = (not a) if rng.random() < flip[k] else a
        rows.append({"kind": k, "old": a, "new": b})
    if kind == "tiny":
        rows += [{"kind": k, "old": rng.random() < 0.5, "new": rng.random() < 0.5} for k in names if k not in use]
    print(json.dumps({"points": rng.choice([1, 2, 3, 4, 5, 5, 5, 6, 7, 10, 15, 20, 50]), "pilot": rows}))

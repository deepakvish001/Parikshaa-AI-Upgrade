import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, k, kind = A[0], A[1], A[2], A[3], A[4]
pool = ["words", "details", "advice", "orders", "links", "rude", "length", "money", "tongue", "night"]
print(t)
for _ in range(t):
    names = rng.sample(pool, rng.randint(1, k) if rng.random() < 0.3 else k)
    price = [rng.choice([1, 2, 5, 10, 50]) if kind == "ties" else rng.choice([rng.randint(1, 9), rng.randint(10, 100), rng.randint(100, 5000)]) if kind != "near" else rng.randint(8, 14) for _ in names]
    if kind == "ties":
        price = [rng.choice(price[:2]) for _ in names]
    checks = []
    for i, name in enumerate(names):
        after = rng.choice(names[:i]) if i and rng.random() < (0.6 if kind == "chain" else 0.25) else None
        checks.append({"name": name, "paise": price[i], "after": after})
    share = {x: rng.choice([0, 0.1, 0.3, 0.6]) for x in names}
    twin = {x: rng.choice(names) for x in names}
    sample = []
    for _ in range(rng.randint(0 if rng.random() < 0.1 else 1, n)):
        hit = [x for x in names if rng.random() < share[x]]
        if kind in ("near", "chain") and hit:
            hit += [x for x in names if twin[x] in hit and x not in hit and rng.random() < 0.8]
        rng.shuffle(hit)
        sample.append(hit)
    rng.shuffle(checks)
    print(json.dumps({"checks": checks, "sample": sample}))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["Asha", "Gupta", "Nayi", "Raja", "Shree", "Lotus", "City", "Meena"]
print(t)
for _ in range(t):
    base = rng.randint(1, 8)
    top = rng.randint(base, 900 if kind == "wide" else 40)
    if kind == "narrow":
        base, top = 1, rng.randint(1, 6)
    start = rng.randint(0, 90000)
    shops = []
    for i in range(rng.randint(max(1, n // 2), n)):
        s = {"shop": "%s-%d" % (rng.choice(NAMES), i + 1), "failed_at": start + (rng.randint(0, 5) if kind != "narrow" else 0), "tries": rng.choice([1, 1, 2, 3, 4, 6, rng.randint(1, 60)]),
             "draw": rng.choice([0, 999, 500, rng.randint(0, 999), rng.randint(0, 999), rng.randint(0, 999)]), "retry_after": None}
        if rng.random() < {"mix": 0.3, "narrow": 0.1, "wide": 0.2, "asked": 0.8}[kind]:
            s["retry_after"] = rng.choice([1, 2, 5, 30, 30, rng.randint(1, 60 if kind != "wide" else 3600)])
        shops.append(s)
    limit = rng.randint(1, 3) if n < 60 else rng.randint(2, 40)
    print(json.dumps({"base": base, "top": top, "limit": limit, "shops": shops}))

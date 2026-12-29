import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, k, kind = A[0], A[1], A[2], A[3]
names = ["late", "cold", "missing", "wrong_item", "spilt", "payment", "rider", "unsafe_food", "refund", "coupon"] + ["kind_%02d" % i for i in range(20)]
print(t)
for _ in range(t):
    top = 2000 if kind == "big" else rng.choice([5, 10, 20, 30, 50])
    need = rng.randint(1, top)
    floor = rng.choice([80, 85, 90, 95, 97, 100, rng.randint(0, 100)])
    kinds = {}
    for name in rng.sample(names, k if kind == "big" else rng.randint(0, k)):
        of = rng.randint(0, min(2000, need * (2 if rng.random() < 0.3 else 1)))
        total = max(need, of)
        must = (floor * total + 99) // 100
        x = rng.random()
        if kind == "line" or x < 0.4:
            wrong = total - must + rng.choice([-1, 0, 0, 1, 1, 2])
            right = of - wrong if x < 0.7 else must + rng.choice([-2, -1, 0, 1])
        else:
            right = sum(rng.random() < 0.9 for _ in range(of)) if of < 100 else rng.randint(of * 4 // 5, of)
        kinds[name] = [min(of, max(0, right)), of]
    print(json.dumps({"kinds": kinds, "need": need, "floor": floor}))

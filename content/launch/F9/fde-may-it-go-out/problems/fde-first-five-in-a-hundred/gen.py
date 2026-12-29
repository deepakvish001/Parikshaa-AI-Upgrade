import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    steps = sorted(rng.sample([1, 2, 5, 10, 20, 25, 50, 75, 100], rng.randint(1, 5)))
    limit = rng.choice([0, 3, 5, 8, 10, 15])
    size = n if kind == "big" else rng.randint(1, n)
    busy = rng.choice([40, 200, 1000, 20000 if kind == "big" else 2000])
    need = rng.choice([1, 10, 20, 50, 100, busy // 4 + 1])
    days = []
    turns = rng.randint(1, size + 3)
    for i in range(size):
        came = 0 if rng.random() < 0.05 else rng.randint(busy // 2, busy)
        if kind == "late" and i >= turns:
            bad = limit * 10 + rng.choice([5, 20, 60])
        elif kind == "line":
            came = came // 100 * 100
            bad = limit * 10 + rng.choice([0, 0, 0, 10])
        else:
            bad = max(0, limit * 10 + rng.randint(-60, 12))
        days.append({"came": came, "bad": min(1000, bad)})
    print(json.dumps({"steps": steps, "need": need, "limit": limit, "first_day": rng.randint(0, 6), "days": days}))

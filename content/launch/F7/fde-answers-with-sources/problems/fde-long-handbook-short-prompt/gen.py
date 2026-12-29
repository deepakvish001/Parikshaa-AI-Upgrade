import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
NAMES = ["exam", "hostel", "notices", "fees", "library", "mess"]
print(t)
for _ in range(t):
    k = rng.randint(1, 6 if kind in ("mix", "big") else 3)
    names = rng.sample(NAMES, k)
    left, parts = 100, []
    for i, name in enumerate(names):
        percent = rng.choice([0, 10, 20, 25, 30, 33, 50, 100 // k])
        percent = min(left, percent if i < k - 1 or rng.random() < 0.5 else left)
        left -= percent
        top = 400 if kind == "big" else 12 if kind == "tight" else 60
        m = n if kind == "big" else rng.choice([0, 1, rng.randint(0, n), n])
        parts.append({"name": name, "percent": percent, "passages": [{"rule": "%s-%d.%d" % (name[0].upper(), i + 1, j + 1), "words": rng.randint(1, top)} for j in range(m)]})
    costs = [p["words"] + 1 for part in parts for p in part["passages"]]
    total = sum(costs)
    if kind == "tight":
        # own rooms that a passage fills to the last word, or misses by one
        rest = rng.choice([total, max(0, total - 1), sum(costs[:rng.randint(0, len(costs))]), rng.randint(0, total + 3)])
    else:
        rest = rng.randint(0, total + 20) if rng.random() < 0.7 else rng.randint(0, 100)
    fixed = rng.randint(0, 900)
    budget = min(100000, fixed + rest)
    if rng.random() < 0.06:
        budget = rng.randint(0, fixed)
    print(json.dumps({"budget": budget, "fixed": fixed, "parts": parts}))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, span, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    first = rng.randint(1, 1800)
    n = rng.randint(1, span)
    cap = rng.randint(1, 8) if span < 30 else rng.randint(8, 50)
    archive = {}
    for d in range(first, first + n):
        if kind == "busy":
            k = rng.choice([0, 0, 1, cap - 1, cap, cap + 1, rng.randint(0, 80)])
        elif kind == "edge":
            k = rng.choice([0, 0, 0, 1, max(0, cap // 2), cap - 1])
        else:
            k = rng.choice([0, 1, rng.randint(0, cap)])
        if k and rng.random() < (0.35 if span >= 30 else 0.8):
            archive[str(d)] = [rng.choice([0, rng.randint(1, 99), rng.randint(1, 9999)]) for _ in range(min(k, 80))]
    print(json.dumps({"first": first, "last": first + n - 1, "cap": cap, "archive": archive}))

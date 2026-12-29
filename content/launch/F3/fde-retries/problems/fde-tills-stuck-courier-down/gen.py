import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    limit = rng.randint(1, 4)
    rest = rng.randint(1, 30) if kind != "long" else rng.randint(30, 200)
    now, down, calls = rng.randint(0, 20), False, []
    for _ in range(rng.randint(0 if kind == "mix" else 1, n)):
        now += rng.choice([0, 0, 1, 1, 2, 3, 5] if kind != "sparse" else [0, 1, 5, 10, 25])
        if rng.random() < (0.08 if n > 100 else 0.2):
            down = not down
        if rng.random() < (0.85 if down else 0.12):
            status = rng.choice([0, 0, 500, 502, 503, 504])
            takes = rng.choice([30, 30, 10, 1, rng.randint(1, 40)]) if kind != "late" else rng.randint(1, 60)
        else:
            status = rng.choice([200, 200, 200, 201, 404, 422, 429, 499])
            takes = rng.choice([1, 1, 2, 4]) if kind != "late" else rng.randint(1, 60)
        calls.append([now, takes, status])
    print(json.dumps({"limit": limit, "rest": rest, "calls": calls}))

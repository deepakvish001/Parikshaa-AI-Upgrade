import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
import math
seed, t, n, kind = A[0], A[1], A[2], A[3]


def near_half(a, b):
    p = math.sqrt(sum(x * x for x in a) * sum(x * x for x in b))
    return p > 0 and abs((sum(x * y for x, y in zip(a, b)) / p * 1e4) % 1 - 0.5) < 1e-6


print(t)
for _ in range(t):
    d = rng.randint(1, 16 if kind == "large" else 4)
    big = 100 if kind == "large" else rng.choice([1, 2, 5])
    q = [rng.randint(-big, big) for _ in range(d)]
    if kind != "large" and rng.random() < 0.06:
        q = [0] * d
    old = d if rng.random() < 0.7 else rng.randint(1, 16)
    m = rng.randint(0 if kind != "large" else n // 2, n)
    rows = []
    for i in rng.sample(range(1, 999), m):
        roll = rng.random()
        model = "v2" if kind == "large" or roll < 0.7 else "v1"
        v = [rng.randint(-big, big) for _ in range(d if model == "v2" else old)]
        if kind == "same" and model == "v2" and any(q) and rng.random() < 0.6:
            v = [x * rng.choice([1, 2, 3, 7]) for x in q] if rng.random() < 0.5 else [x + rng.randint(0, 1) for x in q]
        if model == "v2" and near_half(q, v):
            v = list(q)
        if rng.random() < 0.08:
            v = None if rng.random() < 0.5 else [0] * len(v)
        rows.append({"id": "C%03d" % i, "model": model, "vec": v})
    print(json.dumps({"question": {"model": "v2", "vec": q}, "rows": rows, "k": rng.randint(1, 20 if kind == "large" else 5)}))

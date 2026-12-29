import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
print(t)
for _ in range(t):
    limit = rng.choice([5, 10, 40]) if n < 1000 else 500
    size = rng.randint(0, n) if n < 1000 else n
    marks = []
    ids = rng.sample(range(1, 60 if n < 1000 else 999999), min(59, size // 2 + 1) if n < 1000 else size // 4)
    for order in ids:
        at = rng.randint(0, 40 if n < 1000 else 20000000)
        begin = at
        steps = ["received"] + (["risk"] if rng.random() < 0.8 else []) + (["margin"] if rng.random() < 0.6 else []) + ["exchange"] * rng.choice([1, 1, 2, 3])
        if kind == "again":
            steps = ["received"] + ["risk", "exchange"] * rng.randint(1, 3)
        for s in steps:
            marks.append((at, order, s))
            at += rng.choice([0, 1, 2, 3]) if rng.random() < 0.6 else rng.randint(0, limit)
        if kind == "limit" and at < begin + limit:
            at = begin + limit + rng.choice([0, 0, 1])
        if rng.random() < (0.5 if kind == "hang" else 0.9):
            marks.append((at, order, "done"))
    marks.sort(key=lambda m: m[0])
    print(json.dumps({"marks": [{"ms": a, "order": o, "step": s} for a, o, s in marks[:size]], "limit": limit}))

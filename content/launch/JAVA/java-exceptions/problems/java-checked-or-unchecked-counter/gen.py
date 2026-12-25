import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, limit, kind = A[1], A[2], A[3]
print(q, limit)
for _ in range(q):
    k = 10 if kind in ("good", "late") else rng.randint(1, 10)
    w = []
    for i in range(k):
        if kind == "good":
            w.append(rng.randint(1, limit))
        elif kind == "edge":
            w.append(rng.choice([limit, limit, 1, min(limit, 100), min(limit, 200), limit + 1, 0]))
        elif kind == "late":
            w.append(rng.randint(1, limit) if i < k - 1 else rng.choice([limit + 1, 0, -200000, 200000]))
        else:
            r = rng.randint(1, 100)
            w.append(rng.randint(1, limit) if r <= 80 else rng.randint(limit + 1, min(200000, limit + 500)) if r <= 90 else rng.randint(-5, 0))
    print(k, *w)

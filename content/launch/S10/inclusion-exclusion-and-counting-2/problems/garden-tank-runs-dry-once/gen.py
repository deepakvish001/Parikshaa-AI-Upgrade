import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, kind = A[0], A[1]
days = []
if kind in ("any", "zero", "tight", "over", "exact"):
    for _ in range(rng.randint(1, 12)):
        h, p, q = rng.randint(0, 5), rng.randint(0, 7), rng.randint(0, 9)
        if kind == "zero":
            h = 0
        elif kind == "tight":
            q = h + p
        elif kind == "over":
            q = h + p + rng.randint(-1, 2)
            q = max(q, 0)
        elif kind == "exact":
            q = h
        days.append((h, p, q))
else:
    for _ in range(30000):
        if kind == "half":
            h, p = rng.randint(0, 1000), rng.randint(900000, 10**6)
            q = rng.randint(900000, p)
        elif kind == "zeroh":
            h, p, q = 0, 10**6 - rng.randint(0, 9), 10**6 - rng.randint(10, 99)
        elif kind == "deep":
            h = rng.randint(400000, 500000)
            p = rng.randint(500000, 10**6)
            q = rng.randint(h, min(10**6, h + p))
        elif kind == "edge":
            h = rng.randint(0, 10**6)
            p = rng.randint(0, 10**6 - h)
            q = max(0, min(10**6, h + p + rng.randint(-1, 1)))
        else:
            h, p, q = (rng.randint(0, 10**6) for _ in range(3))
        days.append((h, p, q))
print(len(days))
for d in days:
    print(*d)

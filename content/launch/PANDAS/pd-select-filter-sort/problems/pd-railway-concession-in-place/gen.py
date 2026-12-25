import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, top, kind = A[1], A[2], A[3]
per = max(1, min(top, 3000 // t))
print(t)
for _ in range(t):
    n = per if kind in ("big", "edgeage", "floor") else rng.randint(1, per)
    hi = 5000 if kind == "big" else 10
    off = rng.randint(0, hi)
    limit = rng.randint(0, hi)
    if kind == "floor":
        off, limit = 5000, rng.randint(0, 3)
    print(n, off, limit)
    for _ in range(n):
        age = rng.choice([59, 60, 61]) if kind in ("small", "edgeage") else rng.randint(1, 100)
        fare = rng.choice([max(0, limit - 1), limit, min(5000, limit + 1), rng.randint(0, hi)]) if kind != "floor" else rng.randint(0, 5000)
        print(age, fare)

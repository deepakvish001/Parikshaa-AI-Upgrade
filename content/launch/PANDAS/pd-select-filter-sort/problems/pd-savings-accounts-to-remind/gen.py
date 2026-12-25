import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, m, kind = A[1], A[2], A[3]
schemes = ["basic", "kisan", "senior", "child"]
print(t)
for _ in range(t):
    n = m if kind == "big" else rng.randint(1, m)
    closed = rng.choice(schemes)
    low, limit = rng.randint(0, 100000), rng.randint(0, 2000)
    if kind in ("edges", "big", "closed"):
        low, limit = rng.randint(2, 500), rng.randint(1, 1000)
    print(n, closed, low, limit)
    ids = rng.sample(range(1, 1000001), n)
    for i in range(n):
        scheme = rng.choice(schemes)
        balance, idle = rng.randint(0, 100000), rng.randint(0, 2000)
        if kind in ("edges", "big", "closed"):
            balance = rng.choice([0, low - 1, low, low + 1])
            idle = rng.choice([limit - 1, limit, limit + 1])
        if kind == "closed" and rng.random() < 0.6:
            scheme = closed
        if kind == "empty" and rng.random() < 0.5:
            balance = 0
        print(ids[i], scheme, balance, idle)

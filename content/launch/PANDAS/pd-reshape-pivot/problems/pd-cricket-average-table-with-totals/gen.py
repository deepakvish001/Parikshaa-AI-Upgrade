import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
players = ["amit", "bala", "charu", "dev", "ela", "firoz", "gita", "hari"]
grounds = ["canal", "fort", "lake", "mill", "temple"]
print(t)
for _ in range(t):
    n = size if kind in ("big", "skew") else rng.randint(1, size)
    ps = players[: rng.randint(2, 4 if kind == "gaps" else 8)]
    gs = grounds[: rng.randint(2, 5)]
    print(n)
    for _ in range(n):
        p, g = rng.choice(ps), rng.choice(gs)
        if kind == "skew" and rng.randint(1, 10) <= 8:
            g = gs[0]
        r = rng.choice([0, 200]) if kind == "ends" else rng.randint(0, 200)
        print(p, g, r)

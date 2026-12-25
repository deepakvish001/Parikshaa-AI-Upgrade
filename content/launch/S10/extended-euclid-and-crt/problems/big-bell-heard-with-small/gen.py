import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

T, kind = A[1], A[2]
print(T)
for _ in range(T):
    if kind in ("small", "wide", "edge"):
        p, q = rng.randint(1, 12), rng.randint(1, 12)
        w = rng.randint(0, 3)
        if kind == "wide":
            q = rng.randint(1, 7)
            w = rng.randint(1, 8)
        lo = rng.randint(0, 60)
        hi = lo + rng.randint(0, 200)
        a, b = rng.randrange(p), rng.randrange(q)
        if kind == "edge":
            lo = a + p * rng.randint(0, 5)
            hi = lo + p * rng.randint(0, 8)
    elif kind == "common":
        g = rng.randint(2, 6)
        p, q = g * rng.randint(1, 5), g * rng.randint(2, 6)
        w = rng.randint(0, 2)
        a, b = rng.randrange(p), rng.randrange(q)
        lo = rng.randint(0, 80)
        hi = lo + rng.randint(0, 300)
    else:
        p, q = rng.randint(10**5, 10**6), rng.randint(10**5, 10**6)
        w = 50
        lo, hi = rng.randint(0, 1000), 10**15 - rng.randint(0, 1000)
        if kind == "unit":
            p, q = rng.choice([(1, 10**6), (1, 999983), (2, 10**6)])
        elif kind == "shared":
            p, q = 1000 * rng.randint(100, 1000), 1000 * rng.randint(100, 1000)
        elif kind == "full":
            q = rng.randint(1, 101)
            p = rng.randint(1, 5)
        a, b = rng.randrange(p), rng.randrange(q)
    print(p, a, q, b, w, lo, hi)

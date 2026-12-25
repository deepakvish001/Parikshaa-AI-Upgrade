import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

T, kind = A[1], A[2]
print(T)
for _ in range(T):
    if kind in ("small", "common", "tie", "gate"):
        p, q = rng.randint(1, 15), rng.randint(1, 15)
        if kind == "common":
            g = rng.randint(2, 8)
            p, q = g * rng.randint(1, 5), g * rng.randint(1, 5)
        r1, r2 = rng.randrange(p), rng.randrange(q)
        if kind == "tie":
            h = rng.randint(1, 4)
            p, q = 2 * h * rng.randint(1, 4), 2 * h * rng.randint(1, 4)
            r1 = rng.randrange(p)
            r2 = (r1 + h) % (2 * h) + 2 * h * rng.randrange(q // (2 * h))
        if kind == "gate":
            g = rng.randint(4, 12)
            p, q = g * rng.randint(1, 3), g * rng.randint(1, 3)
            r1 = rng.randint(0, 1)
            r2 = g - rng.randint(1, 2) + g * rng.randrange(q // g)
    else:
        p, q = rng.randint(5 * 10**8, 10**9), rng.randint(5 * 10**8, 10**9)
        r1, r2 = rng.randrange(p), rng.randrange(q)
        if kind == "shared":
            g = rng.randint(2, 10**6)
            p, q = g * rng.randint(10**9 // g // 2, 10**9 // g), g * rng.randint(10**9 // g // 2, 10**9 // g)
            r1, r2 = rng.randrange(p), rng.randrange(q)
        elif kind == "half":
            h = rng.randint(1, 10**4)
            p, q = 2 * h * rng.randint(10**4, 10**9 // (2 * h)), 2 * h * rng.randint(10**4, 10**9 // (2 * h))
            r1 = rng.randrange(p)
            r2 = (r1 + h) % (2 * h) + 2 * h * rng.randrange(q // (2 * h))
        elif kind == "same_period":
            q = p
            r2 = rng.randrange(q)
        elif kind == "far":
            p, q = 999999937, 999999929
            r1, r2 = rng.randrange(1000), rng.randrange(q - 1000, q)
    print(p, r1, q, r2)

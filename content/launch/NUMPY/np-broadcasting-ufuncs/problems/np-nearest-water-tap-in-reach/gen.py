import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, hi_dim, val, kind = A[1], A[2], A[3], A[4]
print(t)
for _ in range(t):
    m = rng.randint(1, hi_dim)
    n = rng.randint(1, hi_dim)
    print(m, n)
    base = 100000 - val if kind == "corner" else 0
    for _ in range(m):
        if kind == "far":
            print(rng.randint(0, 100), rng.randint(0, 100))
        else:
            print(base + rng.randint(0, val), base + rng.randint(0, val))
    for _ in range(n):
        if kind == "far":
            x, y = 100000 - rng.randint(0, 100), 100000 - rng.randint(0, 100)
            r = rng.choice([0, 100, 141000, 141500, 150000])
        else:
            x, y = base + rng.randint(0, val), base + rng.randint(0, val)
            r = rng.randint(0, val)
            if kind == "exact":
                r = rng.randint(0, val)
                x, y = rng.randint(0, val), 0
        print(x, y, r)

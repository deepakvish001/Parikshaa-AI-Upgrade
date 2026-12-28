import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "wide")
    m = n if full else rng.randint(1, n)
    if kind == "whole":
        a = [rng.randint(0, 9) for _ in range(m)]
        c = [rng.randint(1, 4) for _ in range(m)]
        w = [rng.randint(1, 4) for _ in range(m)]
    elif kind == "wide":
        a = [rng.randint(0, 100000) / 100 for _ in range(m)]
        c = [rng.choice([0.1, 1, 30, 1000]) for _ in range(m)]
        w = [rng.choice([0.1, 1, 30, 1000]) for _ in range(m)]
    else:
        a = [rng.randint(0, 5000) / 100 for _ in range(m)]
        c = [rng.randint(100, 9000) / 100 for _ in range(m)]
        w = [rng.randint(10, 1000) / 100 for _ in range(m)]
    cost = sum(p * q for p, q in zip(a, c))
    if kind == "poor":
        B = 0
    elif kind == "rich":
        B = cost * 3 + 500
    else:
        B = cost * rng.choice([0.5, 0.8, 0.95, 1.1, 1.5]) + rng.randint(0, 5)
    out.append("%d %.2f" % (m, min(B, 1e9)))
    out += [" ".join("%.2f" % v for v in row) for row in (a, c, w)]
print("\n".join(out))

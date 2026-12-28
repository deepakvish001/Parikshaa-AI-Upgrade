import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, c, n, g, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(c)]
for _ in range(c):
    big = kind in ("full", "sink", "swell")
    a = n if big else rng.randint(1, n)
    b = g if big else rng.randint(1, g)
    s = {"sink": 1, "swell": 100}.get(kind) or rng.choice([0.5, 2, 9, 40])
    v = {"sink": 0.01, "swell": 100}.get(kind) or rng.choice([0.05, 0.5, 4])
    span = 1000 if kind == "swell" else 200 if big else rng.choice([6, 24, 60])
    t = [round(rng.uniform(0, span), 2) for _ in range(a)]
    if kind == "same":
        t = [rng.choice([5, 5, 9])] * a
    p, q, w = rng.uniform(0, 6), rng.uniform(0, 6), rng.choice([2, 5, 12]) if not big else 9
    y = [s ** 0.5 * (math.sin(x / w + p) + 0.6 * math.cos(x / (1.7 * w) + q)) + rng.gauss(0, v ** 0.5) for x in t]
    y = [round(max(-100, min(100, x)), 3) for x in y]
    pool = [0.3, 0.7, 1.5, 3, 5, 8, 13, 20, 35, 60, 120, 400]
    lengths = rng.sample(pool, b)
    out.append("%d %d %g %g" % (a, b, s, v))
    for row in (t, y, lengths):
        out.append(" ".join("%g" % x for x in row))
print("\n".join(out))

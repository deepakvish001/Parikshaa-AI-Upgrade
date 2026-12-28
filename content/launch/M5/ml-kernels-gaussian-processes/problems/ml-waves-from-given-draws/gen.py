import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, m, D, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for i in range(t):
    big = n >= 1000
    a = n if big else rng.randint(1, n)
    b = m if big else rng.randint(1, m)
    d = 3 if big else rng.randint(1, 4)
    e = D if big else rng.randint(1, D)
    k = ("square", "city", "peak")[i % 3] if kind == "mix" else kind
    g = rng.choice([0.2, 0.5]) if big else rng.choice([0.05, 0.3, 1, 2.5])
    lam = rng.choice([0.05, 1]) if big else rng.choice([0.01, 0.2, 1, 10])
    out.append("%d %d %d %d %s %g %g" % (a, b, d, e, k, g, lam))
    row = lambda: [round(rng.uniform(-4, 4), 2) for _ in range(d)]
    for _ in range(a):
        x = row()
        out.append(" ".join("%g" % v for v in x) + " %g" % round(10 * math.sin(x[0]) + 3 * x[-1] + rng.gauss(0, 1), 2))
    for _ in range(b):
        out.append(" ".join("%g" % v for v in row()))
    for _ in range(e):
        out.append(" ".join("%.4f" % rng.uniform(0.001, 0.999) for _ in range(d)))
print("\n".join(out))

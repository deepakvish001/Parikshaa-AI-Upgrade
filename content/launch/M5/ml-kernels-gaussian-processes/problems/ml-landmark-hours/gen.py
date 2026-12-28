import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, c, n, m, r, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(c)]
for _ in range(c):
    big = kind in ("full", "tight", "gap")
    a = n if big else rng.randint(1, n)
    b = m if big else rng.randint(1, m)
    e = r if big else rng.randint(1, r)
    ell = rng.choice([60, 90]) if big else rng.choice([0.5, 2, 5, 24])
    s, v = rng.choice([1, 9, 50]), rng.choice([0.05, 0.5, 4])
    if kind == "tight":
        s, v = 50, 0.05
    if kind == "loud":
        s, v = rng.choice([0.2, 1]), rng.choice([20, 100])
    step = 0.8 if kind == "tight" else rng.choice([0.8, 1, 1.5])
    z, x = [], rng.uniform(0, 2) * ell
    for _ in range(b):
        z.append(round(x, 2))
        x += ell * step * rng.uniform(1.02, 1.3) + 0.02
    span = min(20000, x)
    lo = span / 2 if kind in ("gap", "away") else 0
    t = [round(rng.uniform(lo, span), 2) for _ in range(a)]
    p = rng.uniform(0, 6)
    y = [round(max(-100, min(100, s ** 0.5 * 1.3 * math.sin(h / (2.2 * ell) + p) + rng.gauss(0, v ** 0.5))), 2) for h in t]
    new = [round(rng.uniform(0, min(20000, span * 1.3)), 2) for _ in range(e)]
    rng.shuffle(z)
    out.append("%d %d %d %g %g %g" % (a, b, e, s, ell, v))
    for row in (t, y, z, new):
        out.append(" ".join(("%.2f" % w).rstrip("0").rstrip(".") for w in row))
print("\n".join(out))

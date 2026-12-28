import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    how = rng.choice(["plain", "wide", "far", "one"]) if kind == "mix" else kind
    a, b = (n, d) if kind in ("full", "tall") else (rng.randint(1, n), rng.randint(1, d))
    if how == "wide":
        a, b = rng.randint(1, max(1, d - 1)), d
    size, lam, steps = 1.0, rng.choice(["0.5", "1", "3", "20"]), rng.randint(0, 8)
    if kind in ("full", "tall"):
        steps = 12
    if how == "far":
        size, lam, steps = rng.choice([60, 300]), rng.choice(["0.05", "0.5", "2"]), rng.randint(1, 2)
    true = [rng.gauss(0, 1.5 / b ** 0.5) for _ in range(b)]
    rows, ys = [], []
    for _ in range(a):
        row = [round(max(-3.3, min(3.3, rng.gauss(0, 1))) * size, 2) for _ in range(b)]
        z = sum(p * q for p, q in zip(row, true)) / size
        y = 1 if rng.random() < 1 / (1 + math.exp(-z)) else 0
        rows.append(" ".join("%g" % v for v in row))
        ys.append(1 if how == "one" else y)
    if kind == "odd":
        a, steps, lam = n, rng.randint(6, 9), "0.5"
        xs = [rng.choice([-1, 1]) for _ in range(a - 1)] + [rng.randint(18, 24)]
        rows = [" ".join([str(x)] + ["%g" % round(rng.gauss(0, 0.3), 1) for _ in range(b - 1)]) for x in xs]
        ys = [1 if x > 0 else 0 for x in xs[:-1]] + [0]
    out += ["%d %d %d %s" % (a, b, steps, lam)] + rows + [" ".join(map(str, ys))]
print("\n".join(out))

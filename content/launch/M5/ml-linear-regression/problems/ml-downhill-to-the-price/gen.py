import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, steps, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    k = d if kind in ("full", "wide") else rng.randint(1, d)
    rows = n if kind in ("full", "wide") else 1 if kind == "single" else rng.randint(1, n)
    s = steps if kind in ("full", "wide") else rng.randint(1, steps)
    lo = 3 if kind == "high" else -5
    b, w = rng.uniform(-30, 30), [rng.uniform(-5, 5) for _ in range(k)]
    X, y = [], []
    for _ in range(rows):
        r = [float(rng.randint(-2, 2)) if kind == "whole" else round(rng.uniform(lo, 5), 2) for _ in range(k)]
        X.append(r)
        y.append(min(100, max(-100, b + sum(p * q for p, q in zip(w, r)) + rng.uniform(-8, 8))))
    size = 1 + sum(v * v for r in X for v in r) / rows
    c = rng.uniform(0.7, 0.95) if kind == "fast" else rng.uniform(0.1, 0.9)
    rate = max(1, int(c / size * 1000000)) / 1000000
    out.append("%d %d %d %.6f" % (rows, k, s, rate))
    out += [" ".join("%.2f" % v for v in r + [p]) for r, p in zip(X, y)]
print("\n".join(out))

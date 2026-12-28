import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m, c = (n, d) if kind == "full" else (rng.randint(1, n), rng.randint(1, d))
    span = 1 if kind == "full" else 2
    whole = kind == "whole" or (kind == "mix" and rng.random() < 0.3)
    x = [rng.randint(-2, 2) if whole else round(rng.uniform(-span, span), 3) for _ in range(c)]
    rows = [[round(rng.uniform(-span, span), 2) for _ in range(c)] for _ in range(m)]
    dead = [kind == "dead" and rng.random() < 0.5 for _ in range(c)]
    for j in range(c):
        if dead[j]:
            x[j] = 0 if whole else 0.0
            for row in rows:
                row[j] = 0
    y = [round(sum(a * b for a, b in zip(row, x)) + rng.gauss(0, 2), 2) for row in rows]
    lam = rng.choice([0, 0.1, 0.5, 1]) if kind != "full" else 0.05
    h = rng.choice([0.001, 0.005, 0.01, 0.02])
    tol = rng.choice([0.01, 0.02, 0.05])
    miss = [sum(a * b for a, b in zip(row, x)) - v for row, v in zip(rows, y)]
    claimed = []
    for j in range(c):
        g = 2 * sum(r * row[j] for r, row in zip(miss, rows)) / m + 4 * lam * x[j] ** 3
        fault = rng.random()
        if fault < 0.08:
            g = -g
        elif fault < 0.16:
            g = g / 2
        elif fault < 0.24:
            g = g - 4 * lam * x[j] ** 3
        elif fault < 0.32:
            g = g * m
        elif fault < 0.4:
            g = g * 1.1
        claimed.append(min(100, max(-100, round(g, 6))))
    out.append("%d %d %g %g %g" % (m, c, lam, h, tol))
    out.append(" ".join(str(v) if whole else "%.3f" % v for v in x))
    out.append(" ".join("%.6f" % (v + 0.0) for v in claimed))
    out.append(" ".join("%.2f" % v for v in y))
    out += [" ".join("%g" % v for v in row) for row in rows]
print("\n".join(out))

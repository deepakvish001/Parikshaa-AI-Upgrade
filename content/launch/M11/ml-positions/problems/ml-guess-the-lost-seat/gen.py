import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, n, d, P, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    dd = d if full else 2 * rng.randint(1, d // 2)
    nn = n if full else rng.randint(1, n)
    base = 100 if full else rng.choice([2, 10, 50, 1000])
    top = P if full else rng.randint(1, P)
    if dd == 2:
        top = min(top, 6)
    speeds = [base ** (-2 * j / dd) for j in range(dd // 2)]
    rows = []
    while len(rows) < nn:
        x = [round(rng.choice([-1, 1]) * rng.uniform(1, 4), 2) for _ in range(dd)]
        p = rng.randrange(top)
        if kind == "last":
            p = top - 1
        if kind == "zero" and rng.random() < 0.5:
            x = [0.0] * dd
        y = []
        noise = 0.02 if full else rng.choice([0.0, 0.1, 0.3, 1.0])
        flip = -1 if kind == "flip" else 1
        for j, w in enumerate(speeds):
            c, s = math.cos(p * w), math.sin(p * w)
            y.append(round(flip * (x[2 * j] * c - x[2 * j + 1] * s) + rng.uniform(-noise, noise), 3))
            y.append(round(flip * (x[2 * j] * s + x[2 * j + 1] * c) + rng.uniform(-noise, noise), 3))
        if kind == "zero" and rng.random() < 0.3:
            y = [0.0] * dd
        if not full and any(x) and any(y):
            m = []
            for g in range(top):
                z = 0.0
                for j, w in enumerate(speeds):
                    c, s = math.cos(g * w), math.sin(g * w)
                    z += (x[2 * j] * c - x[2 * j + 1] * s - y[2 * j]) ** 2 + (x[2 * j] * s + x[2 * j + 1] * c - y[2 * j + 1]) ** 2
                m.append(z)
            m.sort()
            if len(m) > 1 and m[1] - m[0] < 0.001:
                continue
        rows.append(" ".join("%.2f" % v for v in x) + " " + " ".join("%.3f" % v for v in y))
    out.append("%d %d %d %d" % (nn, dd, top, base))
    out += rows
print("\n".join(out))

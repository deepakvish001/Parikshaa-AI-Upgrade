import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, k, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    big = kind in ("full", "chain")
    m = k if big else rng.randint(1, k)
    a = rng.choice([0.5, 1, 2, 3.25]) if not big else rng.choice([0.1, 0.25])
    s = [rng.gauss(0, 1.5) for _ in range(m)]
    w = [[0] * m for _ in range(m)]
    for i in range(m):
        for j in range(i):
            if kind == "chain" and i - j > 1:
                continue
            if kind in ("sparse", "groups") and rng.random() < 0.6:
                continue
            if kind == "groups" and i % 2 != j % 2:
                continue
            n = rng.randint(0, 1000 if big else 9)
            p = 1 / (1 + math.exp(s[j] - s[i]))
            if kind == "sweep":
                p = 1 if i > j else 0
            x = min(2 * n, max(0, round(2 * n * p + (rng.gauss(0, 1) * math.sqrt(n * p * (1 - p)) * 2))))
            if big:
                x -= x % 2
            w[i][j], w[j][i] = x / 2, (2 * n - x) / 2
    out.append("%d %.2f" % (m, a))
    out += [" ".join("%g" % v for v in row) for row in w]
print("\n".join(out))

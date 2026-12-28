import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, r, c, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    a, b = (r, c) if kind in ("full", "fixed") else (rng.randint(1, r), rng.randint(1, c))
    dx, dy = rng.randint(1, 20), rng.randint(1, 20)
    p, q, z = rng.randint(-3, 3), rng.randint(-3, 3), rng.randint(300, 600)
    wave = rng.uniform(0.2, 0.9)
    out.append("%d %d %d %d" % (a, b, dx, dy))
    for i in range(a):
        row = []
        for j in range(b):
            if kind == "plane":
                v = z + p * i + q * j
            elif kind == "few":
                v = rng.randint(0, 2)
            elif kind == "hill":
                v = 500 + 300 * math.sin(wave * i) * math.cos(0.7 * wave * j) + rng.randint(-20, 20)
            else:
                v = rng.randint(0, 1000)
            row.append("%d" % min(1000, max(0, round(v))))
        out.append(" ".join(row))
print("\n".join(out))

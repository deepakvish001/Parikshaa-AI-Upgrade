import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

n, size, kind = A[1], A[2], A[3]
c, d = rng.choice([(0, 1), (1, 1), (-1, 1), (10, 1), (-10, 1), (3, 4), (-9999, 10000)])
if kind == "narrow":
    c, d = 10000, rng.randint(1, 500)
elif kind in ("wide", "exact"):
    c, d = (-10000, rng.randint(1, 30)) if kind == "wide" else (0, 1)
rows = []


def cross(p, q):
    return p[0] * q[1] - p[1] * q[0]


AXES = [(1, 0), (0, 1), (-1, 0), (0, -1), (1, 1), (-1, 1), (-1, -1), (1, -1)]
while len(rows) < n:
    if kind == "exact":
        p, q = rng.sample(AXES, 2)
        s, t = rng.randint(1, size), rng.randint(1, size)
        p, q = (p[0] * s, p[1] * s), (q[0] * t, q[1] * t)
    elif kind == "short":
        p = (rng.randint(-size, size), rng.randint(-size, size))
        q = (p[0] + rng.randint(-2, 2), p[1] + rng.randint(-2, 2))
    elif kind == "seam":
        p = (rng.randint(1, size), rng.randint(0, max(1, size // 20)))
        q = (rng.randint(1, size), -rng.randint(0, max(1, size // 20)))
    else:
        p = (rng.randint(-size, size), rng.randint(-size, size))
        q = (rng.randint(-size, size), rng.randint(-size, size))
    if max(map(abs, p + q)) > 10**4 or cross(p, q) == 0:
        continue
    if rng.random() < 0.5:
        p, q = q, p
    rows.append(p + q)
print(n, c, d)
for row in rows:
    print(*row)

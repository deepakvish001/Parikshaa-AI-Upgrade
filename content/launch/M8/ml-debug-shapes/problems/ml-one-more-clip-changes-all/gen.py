import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def largest(z):
    top = max(z)
    return 1 / sum(math.exp(v - top) for v in z)


for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    c = 8 if kind == "full" else rng.randint(2, 6)
    if kind == "square":
        m = c
    bar = rng.randint(20, 90) / 100 + 0.003
    base = [rng.uniform(-3, 3) for _ in range(c)]
    rows = []
    while len(rows) < m:
        if kind == "tie":
            z = [rng.randint(0, 2) for _ in range(c)]
        elif kind == "huge":
            far = rng.uniform(-990, 990)
            z = [round(far + rng.uniform(-4, 4), 2) for _ in range(c)]
        elif kind == "shifted":
            far = rng.uniform(-20, 20)
            z = [round(far + b + rng.gauss(0, 1), 2) for b in base]
        else:
            z = [round(rng.gauss(0, 2), 2) for _ in range(c)]
        if abs(largest(z) - bar) > 0.00001:
            rows.append(z)
    if kind == "square":
        for i in range(m):
            rows[i] = [6 if j == i else 1 for j in range(c)]
        i, j = rng.randrange(m), rng.randrange(c)
        rows[i][j] += rng.randint(0, 1) * 2
        bar = 0.5
    out.append("%d %d %.3f" % (m, c, bar))
    out += [" ".join(map(str, z)) for z in rows]
print("\n".join(out))

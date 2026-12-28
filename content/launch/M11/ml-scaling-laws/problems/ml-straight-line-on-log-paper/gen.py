import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    mm = m if kind == "full" else rng.randint(1, m)
    nn = n if kind in ("full", "crash") else rng.randint(2, n)
    if kind == "tiny":
        sizes = [rng.choice([1, 2, 4, 8, 16]) for _ in range(nn)]
    else:
        sizes = [int(10 ** rng.uniform(0, 5.5)) for _ in range(nn)]
    i, j = rng.sample(range(nn), 2)
    sizes[i] = rng.randint(1, 50)
    sizes[j] = sizes[i] * rng.randint(4, 1000)
    out.append("%d %d %d" % (mm, nn, rng.choice([1, 1000000, rng.randint(1, 1000000)])))
    out.append(" ".join(map(str, sizes)))
    rate = {"full": 0.1, "clean": 0.0, "crash": 0.7}.get(kind, 0.3)
    for _ in range(mm):
        a, b = rng.uniform(2, 15), rng.uniform(-0.05, 0.25)
        row = []
        for q, s in enumerate(sizes):
            y = min(20.0, max(0.1, a * s ** -b * math.exp(rng.gauss(0, 0.1))))
            if kind == "tiny":
                y = rng.choice([0.5, 1, 2, 4])
            row.append("0" if q not in (i, j) and rng.random() < rate else "%.4f" % y)
        out.append(" ".join(row))
print("\n".join(out))

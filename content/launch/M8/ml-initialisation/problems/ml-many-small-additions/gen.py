import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, top, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    n = top if kind in ("full", "loud") else rng.randint(1, top)
    k = 20 if kind in ("full", "loud") else rng.randint(1, 5)
    v0 = rng.choice([1, 1, 2, 0.5, round(rng.uniform(0.001, 1000), 3)])
    if kind == "equal":
        gains = [rng.choice([0.5, 1, 2])] * n
    elif kind == "zero":
        gains = [rng.choice([0, 0, 0, 1.5]) for _ in range(n)]
    elif kind == "weak":
        gains = [round(rng.uniform(0.0001, 0.02), 4) for _ in range(n)]
    elif kind == "loud":
        gains = [round(rng.uniform(900, 1000), 2) for _ in range(n)]
    elif kind == "one":
        gains = [round(rng.uniform(0.001, 0.1), 4) for _ in range(n)]
        gains[rng.randrange(n)] = 1000
    else:
        gains = [round(max(0.0001, min(1000, math.exp(rng.gauss(0, 1.5)))), 4) for _ in range(n)]
    targets = []
    for _ in range(k):
        r = rng.random()
        if r < 0.1:
            targets.append(v0)
        elif r < 0.2:
            targets.append(max(0.0001, round(v0 * 0.7, 6)))
        else:
            targets.append(round(min(1e9, v0 * 1.02 * math.exp(rng.uniform(0, 6 if rng.random() < 0.8 else 13))) + 1e-4, 4))
    out += ["%d %d %s" % (n, k, v0), " ".join("%g" % g for g in gains), " ".join("%.6f" % x for x in targets)]
print("\n".join(out))

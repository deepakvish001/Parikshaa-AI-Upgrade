import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import bisect
import math
seed, t, k, m, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    kk = k if full else rng.randint(1, k)
    mm = m if full else rng.randint(1, m)
    if kind.endswith("high"):
        base, wide = rng.choice([-900000, 900000]), 6
        tau = rng.choice([1.0, 2.5, 5.0])
    elif kind.endswith("wide"):
        base, wide = 0, 900000
        tau = rng.choice([0.01, 1.0, 40.0, 250000.0])
    elif kind == "tie":
        base, wide = 20, 0
        tau = rng.choice([0.05, 3.0])
    else:
        base, wide = 10, 8
        tau = rng.choice([0.5, 2.0, 4.0, 30.0])
    scores = [round(base + rng.uniform(-wide, wide), 2) for _ in range(kk)]
    if kind == "tie":
        scores = [base + rng.choice([0, 0, 1]) for _ in range(kk)]
    top = max(scores)
    w = [math.exp((s - top) / tau) for s in scores]
    whole = math.fsum(w)
    ends, run = [], 0.0
    for x in w:
        run += x / whole
        ends.append(run)
    draws = []
    while len(draws) < mm:
        u = rng.randint(1, 999998) / 1000000
        at = bisect.bisect_left(ends, u)
        near = ends[max(0, at - 1):at + 1]
        if all(abs(e - u) > 2e-8 for e in near):
            draws.append(u)
    out += ["%d %d %s" % (kk, mm, tau), " ".join("%.2f" % s for s in scores), " ".join("%.6f" % u for u in draws)]
print("\n".join(out))

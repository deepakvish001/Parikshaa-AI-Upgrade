import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, d, q, g, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    full = kind.startswith("full")
    m, w, k, s = (n, d, q, g) if full else (rng.randint(1, n), rng.randint(1, d), rng.randint(1, q), rng.randint(1, g))
    gamma = round(rng.uniform(0.05, 1.5), 3)
    lams = set()
    while len(lams) < s:
        lams.add(round(10 ** rng.uniform(-2, 2), 3))
    noise = rng.choice([0.1, 1, 4])
    slope = [rng.uniform(-3, 3) for _ in range(w)]
    spread = 100 if kind == "far" else 3
    X = [["%.3f" % rng.uniform(-spread, spread) for _ in range(w)] for _ in range(m)]
    if kind == "twin":
        X = [X[rng.randrange((m + 1) // 2)] for _ in range(m)]
    base = rng.uniform(10, 60)
    rows = []
    for x in X:
        h = base + 5 * math.sin(float(x[0])) + sum(a * float(v) for a, v in zip(slope, x)) * (3 / spread) + rng.gauss(0, noise)
        if kind == "flat":
            h = round(base, 1)
        rows.append(" ".join(x) + " %.3f" % max(-100, min(100, h)))
    out += ["%d %d %d %d %.3f" % (m, w, k, s, gamma), " ".join("%.3f" % v for v in sorted(lams))] + rows
    for _ in range(k):
        if rng.random() < 0.3:
            out.append(" ".join(rng.choice(X)))
        else:
            out.append(" ".join("%.3f" % rng.uniform(-spread, spread) for _ in range(w)))
print("\n".join(out))

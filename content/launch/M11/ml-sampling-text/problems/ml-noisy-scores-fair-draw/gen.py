import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    e = d if kind == "full" else rng.randint(1, d)
    k = rng.randint(1, min(m, 5)) if kind == "full" else rng.randint(1, m)
    if kind == "tie":
        s = [float(rng.randint(0, 1)) for _ in range(m)]
    elif kind == "high":
        s = [round(990 + rng.randint(-300, 300) / 100, 2) for _ in range(m)]
    elif kind == "wide":
        s = [rng.randint(-100000, 100000) / 100 for _ in range(m)]
    else:
        s = [round(rng.gauss(0, 1.5), 2) for _ in range(m)]
    out += ["%d %d %d" % (m, e, k), " ".join("%.2f" % x for x in s)]
    for _ in range(e):
        while True:
            if kind == "tie":
                u = [rng.choice([0, 0, 250000, 500000, 750000]) / 1000000 for _ in range(m)]
            elif kind == "zero":
                u = [0.0 if rng.random() < 0.6 else rng.randint(1, 999999) / 1000000 for _ in range(m)]
            else:
                u = [rng.randint(0, 999999) / 1000000 for _ in range(m)]
            v = sorted((a - math.log(-math.log(b)), a, b) for a, b in zip(s, u) if b > 0)
            if all(y[0] - x[0] > 2e-9 or x[1:] == y[1:] for x, y in zip(v, v[1:])):
                break
        out.append(" ".join("%.6f" % x for x in u))
print("\n".join(out))

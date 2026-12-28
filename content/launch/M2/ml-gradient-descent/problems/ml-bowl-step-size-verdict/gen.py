import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, m, k, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def good(d0, q, k):
    if d0 == 0 or q == 0:
        return True
    log = math.log10(abs(d0)) + k * math.log10(abs(q))
    return not 5.999 < log < 6.001


for _ in range(t):
    many = m if kind == "full" else rng.randint(1, m)
    steps = k if kind in ("full", "long") else rng.randint(0, k)
    a = rng.choice([0.05, 0.1, 0.2, 0.3, 0.5, 0.7, 1, 1.5, 2.5, 3, 5, 6, 12.5, 35]) if kind != "real" else round(rng.uniform(0.01, 5), 2)
    c = 0 if kind == "zero" else round(rng.uniform(-20, 20), 2)
    start = c if kind == "bottom" else round(rng.uniform(-20, 20), 2)
    rates = []
    while len(rates) < many:
        s = rng.choice([0.1, 1, 2, rng.uniform(0, 0.1), rng.uniform(0.1, 1), rng.uniform(1, 2), rng.uniform(2, 2.5)])
        if kind == "long":
            s = rng.choice([1, 2, rng.uniform(0, 0.001), rng.uniform(1.999, 2.001), 2])
        r = min(10, max(0.0001, round(s / (2 * a), 4)))
        if good(start - c, round(1 - 2 * a * r, 9), steps):
            rates.append("%.4f" % r)
    out += ["%d %d %.2f %.2f %.2f" % (many, steps, a, c, start), " ".join(rates)]
print("\n".join(out))

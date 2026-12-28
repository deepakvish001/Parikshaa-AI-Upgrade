import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
from bisect import bisect_left
seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]


def near(run, x):
    i = bisect_left(run, x)
    return any(abs(run[j] - x) < 2e-9 for j in (i - 1, i) if 0 <= j < len(run))


out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    e = d if kind == "full" else rng.randint(1, d)
    if kind == "tie":
        s = [rng.randint(0, 2) / 2 for _ in range(m)]
    elif kind == "huge":
        base = rng.choice([-990, 990])
        s = [base + rng.randint(-300, 300) / 100 for _ in range(m)]
    elif kind == "wide":
        s = [rng.randint(-100000, 100000) / 100 for _ in range(m)]
    else:
        s = [round(rng.gauss(0, 0.3 if kind == "full" else 1.5), 2) for _ in range(m)]
    k = m if rng.random() < 0.15 else rng.randint(1, m)
    if kind == "full":
        k = max(1, m * 4 // 5)
    r = sorted(s, reverse=True)[:k]
    w = [math.exp(x - r[0]) for x in r]
    total = math.fsum(w)
    run, a = [], 0.0
    for x in w:
        a += x / total
        run.append(a)
    p = 1.0
    if rng.random() > 0.12:
        for _ in range(100):
            q = rng.randint(1, 9999) / 10000
            if kind == "full":
                q = rng.randint(8500, 9800) / 10000
            if not near(run, q):
                p = q
                break
    kept = k if p == 1 else min(k, bisect_left(run, p) + 1)
    done = [x / run[kept - 1] for x in run[:kept]]
    us = []
    while len(us) < e:
        u = rng.choice([0, 999999, rng.randint(0, 999999)]) / 1000000 if kind != "full" else rng.randint(0, 999999) / 1000000
        if u == 0 or not near(done, u):
            us.append(u)
    out += ["%d %d %.4f %d" % (m, k, p, e), " ".join("%.2f" % x for x in s), " ".join("%.6f" % x for x in us)]
print("\n".join(out))

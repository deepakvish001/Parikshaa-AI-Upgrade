import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def spread(b):
    cut = rng.choice([1, 2, b])
    w = [rng.random() ** rng.choice([1, 4, 12]) if j < cut or rng.random() < 0.6 else 0.0 for j in range(b)]
    if rng.random() < 0.4:
        w[rng.randrange(b)] += 10 * b
    s = sum(w) or 1.0
    p = [int(10000 * x / s) for x in w]
    p[rng.randrange(b)] += 10000 - sum(p)
    return p


def halves(b):
    p = [0] * b
    parts = rng.choice([x for x in ([10000], [5000, 5000], [5000, 2500, 2500], [2500] * 4) if len(x) <= b])
    for where, v in zip(rng.sample(range(b), len(parts)), parts):
        p[where] = v
    return p


for _ in range(t):
    a, b = (m, n) if kind in ("full", "tail") else (rng.randint(1, m), rng.randint(1, n))
    rows = [halves(b) if kind == "halves" else spread(b) for _ in range(a)]
    if kind == "tail":
        for i in range(a - 40, a):
            rows[i] = [0] * b
            rows[i][rng.randrange(b)] = 10000
    ent = [sum(-x / 10000 * math.log2(x / 10000) for x in row if x) for row in rows]
    while True:
        if kind == "halves":
            level = rng.choice([0.0, 0.5, 1.0, 1.5, 2.0])
        elif kind == "tail":
            level = 0.001
        else:
            level = round(rng.uniform(0, max(ent) + 0.3), 3)
        if kind == "halves" or all(abs(h - level) > 0.00002 for h in ent):
            break
    if kind == "tail":
        r = 40
    else:
        r = rng.randint(1, max(1, min(a, 4)) + (rng.random() < 0.1))
    out.append("%d %d %d %.3f" % (a, b, r, level))
    out += [" ".join("%.4f" % (x / 10000) for x in row) for row in rows]
print("\n".join(out))

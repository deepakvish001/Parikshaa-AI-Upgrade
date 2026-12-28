import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, n, kind = A[0], A[1], A[2], A[3]


def sums(scores, T, k):
    top = max(scores)
    kept = sorted(sorted(range(len(scores)), key=lambda i: (-scores[i], i))[:k])
    w = [math.exp((scores[i] - top) / T) for i in kept]
    total, run, res = math.fsum(w), 0.0, []
    for v in w:
        run += v
        res.append(run / total)
    return res


out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    k = rng.randint(max(1, m // 2), m) if kind == "full" else rng.randint(1, m)
    T = round(rng.choice([0.05, 0.3, 0.7, 1.0, 1.5, 4.0, 10.0]), 3)
    if kind == "zero":
        T = 0
    if kind == "tie":
        scores = [float(rng.randint(0, 2)) for _ in range(m)]
        T = rng.choice([0.7, 1.0, 2.0])
    elif kind == "huge":
        base = rng.choice([-1990, 1990])
        scores = [round(base + rng.uniform(-5, 5), 3) for _ in range(m)]
        T = rng.choice([0.5, 1.0, 2.0])
    elif kind == "wide":
        scores = [round(rng.uniform(-2000, 2000), 3) for _ in range(m)]
    else:
        scores = [round(rng.gauss(0, 3), 3) for _ in range(m)]
    s = sums(scores, T, k) if T else []
    while True:
        u = round(rng.uniform(0.0001, 0.9999), 6)
        if all(abs(v - u) > 3e-7 for v in s):
            break
    out += ["%d %d %g %.6f" % (m, k, T, u), " ".join("%g" % x if kind == "tie" else "%.3f" % x for x in scores)]
print("\n".join(out))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math
seed, t, N, m, n, T, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
out = [str(t)]
for _ in range(t):
    if kind in ("full", "tall"):
        a, b, c, d = N, m, n, T
    else:
        a, b, c, d = rng.randint(1, N), rng.randint(1, m), rng.randint(1, n), rng.randint(1, T)
    eta = rng.choice([0.05, 0.1, 0.25, 0.5, 1])
    eps = rng.choice([0.001, 0.01, 0.1, 1]) if kind != "bigeps" else rng.choice([4, 10])
    scale = [1.0] * b
    if kind == "uneven":
        scale = [rng.choice([0.1, 1, 4]) for _ in range(b)]
    X = [[rng.gauss(0, 1) * scale[j] for j in range(b)] for _ in range(a)]
    if kind == "twins" and b > 1:
        for row in X:
            row[-1] = row[0]
    true = [[rng.gauss(0, 1) for _ in range(c)] for _ in range(b)]
    shrink = 1 / math.sqrt(b)
    Y = []
    for row in X:
        base = [shrink * sum(x * w[j] for x, w in zip(row, true)) for j in range(c)]
        if kind in ("twins", "full", "tall"):
            base = [2 * base[0] + 0.3 * v for v in base]
        Y.append([v + rng.gauss(0, 0.1) for v in base])
    cut = lambda v: "%.3f" % max(-20.0, min(20.0, v))
    out.append("%d %d %d %d %g %g" % (a, b, c, d, eta, eps))
    out += [" ".join(cut(v) for v in row) for row in X]
    out += [" ".join(cut(v) for v in row) for row in Y]
print("\n".join(out))

import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, most, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    full = kind == "full"
    n = most if full else rng.randint(1, most)
    d = 8 if full else rng.randint(1, 4)
    a = 6 if full else rng.randint(2, 4)
    size = rng.choice([50, 64]) if full else rng.randint(1, max(1, n))
    if kind == "whole":
        size = n + rng.randint(0, 3)
    epochs = 15 if full else rng.randint(1, 8)
    lr = rng.choice([0.1, 0.3]) if full else rng.choice([0.2, 0.5, 1.0, 1.5])
    clip = rng.choice([0.1, 0.2, 0.3])
    limit = 10.0 if full else rng.choice([0.02, 0.05, 0.1, 0.3, 1.0])
    theta = [[round(rng.uniform(-1, 1), 2) for _ in range(a)] for _ in range(d)]
    # "moved": the log was made by other weights, so some ratios start outside the range
    drift = {"moved": 0.8, "full": 0.3}.get(kind, 0.0)
    old = [[v + rng.uniform(-drift, drift) for v in row] for row in theta]
    out.append("%d %d %d %d %d %.2f %.2f %.3f" % (n, d, a, epochs, size, lr, clip, limit))
    for _ in range(n):
        x = [rng.randint(-10, 10) / 10 for _ in range(d)]
        z = [sum(x[k] * old[k][j] for k in range(d)) for j in range(a)]
        total = math.log(sum(math.exp(v) for v in z))
        j = rng.randrange(a)
        good = rng.choice([1, -1]) if kind == "signs" else rng.randint(-20, 20) / 10
        out.append("%d %.6f %.1f %s" % (j, min(0.0, z[j] - total), good, " ".join("%.1f" % v for v in x)))
    out += [" ".join("%.2f" % v for v in row) for row in theta]
print("\n".join(out))

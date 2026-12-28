import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import math

seed, t, T, K, B, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    fixed = kind in ("full", "quiet", "hold")
    m = T if fixed else rng.randint(1, T)
    k = K if fixed else rng.randint(2, K)
    b = B if fixed else rng.randint(1, B)
    gamma = 0 if kind == "plain" else rng.choice([0.25, 0.5, 1, 1.5])
    out.append("%d %d %d %s" % (m, k, b, gamma))
    for _ in range(k):
        out.append(" ".join("%.2f" % rng.uniform(-2, 2 if kind != "hold" else 0.5) for _ in range(k)))
    if kind == "tie":
        out[-k:] = [" ".join(["0.50"] * k) for _ in range(k)]
    heard = 0
    for _ in range(m):
        if kind == "tie":
            out.append(" ".join("%.4f" % rng.choice([-1, -1, -2]) for _ in range(k)))
            continue
        w = [math.exp(rng.gauss(0, 1.2)) for _ in range(k)]
        if kind == "quiet":
            w[0] *= 6
        if kind == "hold":
            if rng.random() < 0.3:
                heard = rng.randrange(k)
            w[heard] *= 12
        s = sum(w)
        out.append(" ".join("%.4f" % min(0.0, max(-50.0, math.log(x / s))) for x in w))
print("\n".join(out))

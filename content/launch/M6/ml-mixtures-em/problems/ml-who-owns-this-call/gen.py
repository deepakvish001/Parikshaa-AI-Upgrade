import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, dmax, kmax, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out = [str(t)]
for _ in range(t):
    m = n if kind == "full" else rng.randint(1, n)
    d = dmax if kind == "full" else rng.randint(1, dmax)
    k = kmax if kind == "full" else rng.randint(1, kmax)
    parts = [0] * k
    for _ in range(100):
        parts[rng.randrange(k)] += 1
    if kind == "zero" and k > 1:
        parts[1] += parts[0]
        parts[0] = 0
    wide = 500 if kind == "far" else 6
    mu = [[rng.uniform(-6, 6) for _ in range(d)] for _ in range(k)]
    if kind == "same":
        mu = [mu[0]] * k
    out.append("%d %d %d" % (m, d, k))
    for _ in range(m):
        out.append(" ".join("%.2f" % rng.uniform(-wide, wide) for _ in range(d)))
    out.append(" ".join("%.2f" % (p / 100) for p in parts))
    out += [" ".join("%.2f" % v for v in row) for row in mu]
    for _ in range(k):
        out.append(" ".join("%.2f" % (rng.uniform(0.05, 0.5) if kind == "far" else rng.uniform(0.3, 9)) for _ in range(d)))
print("\n".join(out))

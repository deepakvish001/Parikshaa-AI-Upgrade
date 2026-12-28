import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, B, N, D, kind = A[0], A[1], A[2], A[3], A[4], A[5]
full = kind.startswith("full")
out = [str(t)]
for _ in range(t):
    b = B if full else rng.randint(1, B)
    n = N if full else rng.randint(1, N)
    d = D if full else rng.randint(1, D)
    if kind == "tie":
        r = rng.choice([[0.5, 0.5], [0.5, 0.25, 0.25], [1, 0, 0], [0.5, 0, 0], [0.25, 0.25, 0.25], [0, 0, 0]])[:b]
        b = len(r)
        c, v = rng.choice([0, 0, 0.25, 0.5]), rng.choice([0, 0.25, 0.5, 0.125])
    else:
        raw = sorted((rng.random() ** 3 + 0.02 for _ in range(b)), reverse=True)
        total = rng.uniform(0.75, 1.0) if kind != "fullwide" else 0.97
        r = [int(10000 * total * x / sum(raw)) / 10000 for x in raw]
        c, v = rng.uniform(0, 0.25), rng.uniform(0, 0.12)
        if kind == "deep":
            c, v = rng.uniform(0, 0.02), rng.uniform(0, 0.05)
        if full:
            c, v = rng.uniform(0.02, 0.05), rng.uniform(0.000005, 0.00002)
        if kind == "mid":
            c, v = rng.uniform(0.02, 0.15), rng.uniform(0.001, 0.01)
    out.append("%d %d %d %.6f %.6f" % (b, n, d, c, v))
    out.append(" ".join("%.4f" % x for x in r))
print("\n".join(out))

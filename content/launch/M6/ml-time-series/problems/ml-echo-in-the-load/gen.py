import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "deep") else rng.randint(2, n)
    p = rng.randint(1, min(5, m - 1))
    s = rng.randint(1, 8)
    if kind == "full":
        p, s = 24, 200
    if kind == "deep":
        p, s = 1000, 200
    if kind == "order":
        p = min(m - 1, 6)
    if kind == "equal":
        x = [rng.choice([0.1, 0.7, 33.33, 5.0, 0.0])] * m
        if rng.random() < 0.3:
            x[rng.randint(0, m - 1)] += 0.01
    elif kind == "swing":
        x = [500 + (200 if i % 2 else -200) + rng.randint(-60, 60) for i in range(m)]
    else:
        keep = rng.choice([0.3, 0.6, 0.8])
        v, x = 0.0, []
        for i in range(m):
            v = keep * v + rng.gauss(0, 40)
            x.append(500 + v + (30 if i % 24 < 12 else -30))
    x = ["%.2f" % min(1000, max(0, v)) for v in x]
    out += ["%d %d %d" % (m, p, s), " ".join(x)]
print("\n".join(out))

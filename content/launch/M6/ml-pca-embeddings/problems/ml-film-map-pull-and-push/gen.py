import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, d, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    m = n if t <= 2 else rng.randint(4, n)
    dd = d if t <= 2 else rng.randint(1, d)
    centres = [[rng.uniform(-8, 8) for _ in range(dd)] for _ in range(3)]
    xs = []
    for i in range(m):
        if kind == "groups":
            c = centres[i % 3]
            xs.append([v + rng.gauss(0, 1) for v in c])
        else:
            xs.append([rng.uniform(-5, 5) for _ in range(dd)])
    if kind == "outlier":
        xs[rng.randrange(m)] = [rng.choice([-1, 1]) * rng.uniform(700, 1000) for _ in range(dd)]
    size = 60 if kind == "wide" else 3
    ys = [[rng.uniform(-size, size) for _ in range(2)] for _ in range(m)]
    if kind == "stacked":
        ys = [[float(rng.randint(0, 1)), float(rng.randint(0, 1))] for _ in range(m)]
    top = min(m - 1.2, 30.0)
    out.append("%d %d %.2f" % (m, dd, rng.uniform(1.5, max(1.5, top))))
    out += [" ".join("%.3f" % v for v in r) for r in xs + ys]
print("\n".join(out))

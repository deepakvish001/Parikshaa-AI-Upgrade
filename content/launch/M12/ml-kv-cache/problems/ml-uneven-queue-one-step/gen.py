import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    b = size if kind in ("full", "long") else rng.randint(1, size)
    d, h = rng.choice([(1, 1), (2, 1), (2, 2), (3, 3), (4, 2), (4, 4), (6, 2), (6, 3)])
    m, lim = rng.randint(1, 6), 1.5
    if kind in ("full", "long"):
        d, h, m = 16, 4, 100
    if kind == "heads":
        d, h = rng.choice([(4, 2), (6, 2), (6, 3), (8, 4), (8, 2)])
    if kind == "big":
        lim = 10
    if kind in ("full", "long"):
        lim = 0.7
    out.append("%d %d %d %d" % (b, d, h, m))
    for _ in range(m + 4 * d):
        out.append(" ".join("%.2f" % rng.uniform(-lim, lim) for _ in range(d)))
    for r in range(b):
        p, g = rng.randint(1, 7), rng.randint(0, 5)
        if kind == "same":
            p = 3
        if kind == "stop":
            g = rng.choice([0, 0, 1, 6])
        if kind == "full":
            p, g = rng.randint(1, 200), rng.randint(60, 100)
        if kind == "long":
            p, g = rng.choice([1, 2, 300]), rng.choice([1, 100, 100])
        out.append("%d %d %s" % (p, g, " ".join(str(rng.randint(0, m - 1)) for _ in range(p + g))))
print("\n".join(out))
